require("dotenv").config({ path: ".env.local" });

const cors = require("cors");
const crypto = require("crypto");
const express = require("express");
const { MongoClient, ObjectId } = require("mongodb");

const app = express();
const port = Number(process.env.AUTH_PORT || 3001);
const mongoUri = process.env.MONGODB_URI;
const databaseName = process.env.MONGODB_DB_NAME || "restate";
const sessionDurationMs = 30 * 24 * 60 * 60 * 1000;
const PROPERTY_FILTER_ALL = "All";

if (!mongoUri) {
  console.error("Missing MONGODB_URI in .env.local");
  process.exit(1);
}

const mongoClient = new MongoClient(mongoUri);
let database;

app.use(cors());
app.use(express.json());

function buildDemoProfile() {
  const name = process.env.AUTH_DEMO_NAME || "Alex Restate";
  const email = process.env.AUTH_DEMO_EMAIL || "alex.restate@gmail.com";
  const avatar =
    process.env.AUTH_DEMO_AVATAR ||
    `https://ui-avatars.com/api/?name=${encodeURIComponent(
      name
    )}&background=4285F4&color=FFFFFF&size=256`;

  return {
    name,
    email,
    avatar,
    picture: avatar,
    provider: "google",
  };
}

function serializeUser(user) {
  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    avatar: user.avatar,
    picture: user.picture || user.avatar,
    provider: user.provider || "google",
    createdAt: new Date(user.createdAt).toISOString(),
    updatedAt: new Date(user.updatedAt).toISOString(),
  };
}

function serializeProperty(property) {
  return {
    id: property._id.toString(),
    name: property.name,
    type: property.type,
    description: property.description,
    address: property.address,
    city: property.city,
    state: property.state,
    price: property.price,
    area: property.area,
    bedrooms: property.bedrooms,
    bathrooms: property.bathrooms,
    rating: property.rating,
    image: property.image,
    featured: Boolean(property.featured),
    facilities: Array.isArray(property.facilities) ? property.facilities : [],
    gallery: Array.isArray(property.gallery) ? property.gallery : [],
    createdAt: property.createdAt ? new Date(property.createdAt).toISOString() : null,
    updatedAt: property.updatedAt ? new Date(property.updatedAt).toISOString() : null,
    agent: property.agent
      ? {
          id: property.agent._id?.toString?.() ?? null,
          name: property.agent.name,
          email: property.agent.email,
          avatar: property.agent.avatar,
          phone: property.agent.phone,
        }
      : null,
    reviews: Array.isArray(property.reviews)
      ? property.reviews.map((review) => ({
          id: review._id?.toString?.() ?? null,
          name: review.name,
          avatar: review.avatar,
          review: review.review,
          rating: review.rating,
        }))
      : [],
  };
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function buildPropertyFilters({ filter, query }) {
  const mongoFilter = {};

  if (filter && filter !== PROPERTY_FILTER_ALL) {
    mongoFilter.type = filter;
  }

  if (query) {
    const searchPattern = new RegExp(escapeRegex(query), "i");
    mongoFilter.$or = [
      { name: searchPattern },
      { address: searchPattern },
      { city: searchPattern },
      { state: searchPattern },
      { type: searchPattern },
    ];
  }

  return mongoFilter;
}

function getPositiveLimit(value, fallback) {
  const parsed = Number(value);

  if (!Number.isFinite(parsed) || parsed <= 0) {
    return fallback;
  }

  return Math.min(parsed, 50);
}

async function getDatabase() {
  if (!database) {
    await mongoClient.connect();
    database = mongoClient.db(databaseName);

    await Promise.all([
      database.collection("users").createIndex({ email: 1 }, { unique: true }),
      database.collection("sessions").createIndex({ token: 1 }, { unique: true }),
      database
        .collection("sessions")
        .createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }),
    ]);
  }

  return database;
}

async function getSession(token) {
  const db = await getDatabase();
  const sessions = db.collection("sessions");

  return sessions.findOne({
    token,
    expiresAt: { $gt: new Date() },
  });
}

async function requireSession(req, res, next) {
  const authorizationHeader = req.headers.authorization;

  if (!authorizationHeader?.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const token = authorizationHeader.replace("Bearer ", "").trim();

  if (!token) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const session = await getSession(token);

  if (!session) {
    return res.status(401).json({ message: "Session expired or invalid" });
  }

  req.sessionToken = token;
  req.session = session;
  next();
}

app.get("/health", (_req, res) => {
  res.json({ ok: true });
});

app.get("/properties/latest", async (req, res) => {
  try {
    const db = await getDatabase();
    const limit = getPositiveLimit(req.query.limit, 5);
    const properties = await db
      .collection("properties")
      .find({ featured: true })
      .sort({ updatedAt: -1, createdAt: -1 })
      .limit(limit)
      .toArray();

    return res.json({
      properties: properties.map(serializeProperty),
    });
  } catch (error) {
    console.error("Get latest properties failed", error);
    return res.status(500).json({ message: "Unable to fetch latest properties" });
  }
});

app.get("/properties", async (req, res) => {
  try {
    const db = await getDatabase();
    const filter =
      typeof req.query.filter === "string" && req.query.filter.trim().length > 0
        ? req.query.filter.trim()
        : PROPERTY_FILTER_ALL;
    const query =
      typeof req.query.query === "string" && req.query.query.trim().length > 0
        ? req.query.query.trim()
        : "";
    const limit = getPositiveLimit(req.query.limit, 10);
    const mongoFilter = buildPropertyFilters({ filter, query });
    const properties = await db
      .collection("properties")
      .find(mongoFilter)
      .sort({ featured: -1, rating: -1, createdAt: -1 })
      .limit(limit)
      .toArray();

    return res.json({
      properties: properties.map(serializeProperty),
      total: properties.length,
      filter,
      query,
    });
  } catch (error) {
    console.error("Get properties failed", error);
    return res.status(500).json({ message: "Unable to fetch properties" });
  }
});

app.get("/properties/:id", async (req, res) => {
  try {
    const db = await getDatabase();
    const propertyId = req.params.id;

    if (!propertyId || !ObjectId.isValid(propertyId)) {
      return res.status(400).json({ message: "Invalid property id" });
    }

    const property = await db
      .collection("properties")
      .findOne({ _id: new ObjectId(propertyId) });

    if (!property) {
      return res.status(404).json({ message: "Property not found" });
    }

    return res.json({ property: serializeProperty(property) });
  } catch (error) {
    console.error("Get property by id failed", error);
    return res.status(500).json({ message: "Unable to fetch property" });
  }
});

app.post("/auth/google-login", async (_req, res) => {
  try {
    const db = await getDatabase();
    const users = db.collection("users");
    const sessions = db.collection("sessions");
    const now = new Date();
    const profile = buildDemoProfile();

    const result = await users.findOneAndUpdate(
      { email: profile.email },
      {
        $set: {
          name: profile.name,
          email: profile.email,
          avatar: profile.avatar,
          picture: profile.picture,
          provider: profile.provider,
          updatedAt: now,
        },
        $setOnInsert: {
          createdAt: now,
        },
      },
      {
        upsert: true,
        returnDocument: "after",
      }
    );

    const user = result;

    if (!user) {
      return res.status(500).json({ message: "Unable to create session user" });
    }

    const sessionToken = crypto.randomBytes(32).toString("hex");

    await sessions.insertOne({
      token: sessionToken,
      userId: user._id,
      createdAt: now,
      expiresAt: new Date(now.getTime() + sessionDurationMs),
    });

    return res.json({
      sessionToken,
      user: serializeUser(user),
    });
  } catch (error) {
    console.error("Google login failed", error);
    return res.status(500).json({ message: "Unable to sign in" });
  }
});

app.get("/auth/me", requireSession, async (req, res) => {
  try {
    const db = await getDatabase();
    const user = await db.collection("users").findOne({ _id: req.session.userId });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.json({ user: serializeUser(user) });
  } catch (error) {
    console.error("Get user failed", error);
    return res.status(500).json({ message: "Unable to fetch user" });
  }
});

app.post("/auth/sign-out", requireSession, async (req, res) => {
  try {
    const db = await getDatabase();
    await db.collection("sessions").deleteOne({ token: req.sessionToken });
    return res.status(204).send();
  } catch (error) {
    console.error("Sign out failed", error);
    return res.status(500).json({ message: "Unable to sign out" });
  }
});

app.listen(port, () => {
  console.log(`Auth server running on http://localhost:${port}`);
});

process.on("SIGINT", async () => {
  await mongoClient.close();
  process.exit(0);
});
