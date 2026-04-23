import dotenv from "dotenv";
import path from "path";
import { pathToFileURL } from "url";
import { MongoClient, ObjectId } from "mongodb";
import { galleryImages, seedAgents, seedProperties, seedReviews } from "./data";

dotenv.config({ path: path.resolve(process.cwd(), ".env.local") });

const mongoUri = process.env.MONGODB_URI;
const databaseName = process.env.MONGODB_DB_NAME || "restate";

type AgentDocument = {
  _id: ObjectId;
  name: string;
  email: string;
  avatar: string;
  phone: string;
  createdAt: Date;
  updatedAt: Date;
};

type ReviewDocument = {
  _id: ObjectId;
  name: string;
  avatar: string;
  review: string;
  rating: number;
  createdAt: Date;
  updatedAt: Date;
};

type GalleryDocument = {
  _id: ObjectId;
  image: string;
  createdAt: Date;
  updatedAt: Date;
};

type PropertyDocument = {
  _id: ObjectId;
  name: string;
  type: string;
  description: string;
  address: string;
  city: string;
  state: string;
  price: number;
  area: number;
  bedrooms: number;
  bathrooms: number;
  rating: number;
  image: string;
  featured: boolean;
  facilities: string[];
  gallery: string[];
  galleryIds: ObjectId[];
  agentId: ObjectId;
  agent: Pick<AgentDocument, "_id" | "name" | "email" | "avatar" | "phone">;
  reviewIds: ObjectId[];
  reviews: Array<Pick<ReviewDocument, "_id" | "name" | "avatar" | "review" | "rating">>;
  createdAt: Date;
  updatedAt: Date;
};

function getRequiredEnv(name: string, value: string | undefined) {
  if (!value) {
    throw new Error(`Missing ${name} in .env.local`);
  }

  return value;
}

function pickReviewWindow<T>(items: T[], startIndex: number, count: number) {
  return Array.from({ length: count }, (_, offset) => {
    return items[(startIndex + offset) % items.length];
  });
}

async function seed() {
  const resolvedMongoUri = getRequiredEnv("MONGODB_URI", mongoUri);
  const client = new MongoClient(resolvedMongoUri);

  try {
    await client.connect();

    const db = client.db(databaseName);
    const agentsCollection = db.collection<AgentDocument>("agents");
    const reviewsCollection = db.collection<ReviewDocument>("reviews");
    const galleriesCollection = db.collection<GalleryDocument>("galleries");
    const propertiesCollection = db.collection<PropertyDocument>("properties");

    await Promise.all([
      agentsCollection.deleteMany({}),
      reviewsCollection.deleteMany({}),
      galleriesCollection.deleteMany({}),
      propertiesCollection.deleteMany({}),
    ]);

    const now = new Date();

    const agentDocuments: AgentDocument[] = seedAgents.map((agent) => ({
      _id: new ObjectId(),
      ...agent,
      createdAt: now,
      updatedAt: now,
    }));

    const reviewDocuments: ReviewDocument[] = seedReviews.map((review) => ({
      _id: new ObjectId(),
      ...review,
      createdAt: now,
      updatedAt: now,
    }));

    const galleryDocuments: GalleryDocument[] = galleryImages.map((image) => ({
      _id: new ObjectId(),
      image,
      createdAt: now,
      updatedAt: now,
    }));

    const agentByEmail = new Map(
      agentDocuments.map((agent) => [agent.email, agent] as const)
    );

    const propertyDocuments: PropertyDocument[] = seedProperties.map(
      (property, index) => {
        const agent = agentByEmail.get(property.agentEmail);

        if (!agent) {
          throw new Error(
            `No seeded agent found for property ${property.name} using ${property.agentEmail}`
          );
        }

        const propertyGalleryDocs = property.gallery
          .map((image) =>
            galleryDocuments.find((galleryDocument) => galleryDocument.image === image)
          )
          .filter((galleryDocument): galleryDocument is GalleryDocument => Boolean(galleryDocument));

        const propertyReviewDocs = pickReviewWindow(
          reviewDocuments,
          index,
          Math.min(3, reviewDocuments.length)
        );

        return {
          _id: new ObjectId(),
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
          featured: property.featured,
          facilities: property.facilities,
          gallery: property.gallery,
          galleryIds: propertyGalleryDocs.map((galleryDocument) => galleryDocument._id),
          agentId: agent._id,
          agent: {
            _id: agent._id,
            name: agent.name,
            email: agent.email,
            avatar: agent.avatar,
            phone: agent.phone,
          },
          reviewIds: propertyReviewDocs.map((reviewDocument) => reviewDocument._id),
          reviews: propertyReviewDocs.map((reviewDocument) => ({
            _id: reviewDocument._id,
            name: reviewDocument.name,
            avatar: reviewDocument.avatar,
            review: reviewDocument.review,
            rating: reviewDocument.rating,
          })),
          createdAt: now,
          updatedAt: now,
        };
      }
    );

    await Promise.all([
      agentsCollection.insertMany(agentDocuments),
      reviewsCollection.insertMany(reviewDocuments),
      galleriesCollection.insertMany(galleryDocuments),
      propertiesCollection.insertMany(propertyDocuments),
    ]);

    await Promise.all([
      agentsCollection.createIndex({ email: 1 }, { unique: true }),
      propertiesCollection.createIndex({ featured: 1 }),
      propertiesCollection.createIndex({ type: 1 }),
      propertiesCollection.createIndex({ city: 1 }),
      propertiesCollection.createIndex({ name: "text", address: "text", city: "text" }),
      reviewsCollection.createIndex({ rating: -1 }),
    ]);

    console.log(`Seeded MongoDB database "${databaseName}" successfully.`);
    console.log(`agents: ${agentDocuments.length}`);
    console.log(`reviews: ${reviewDocuments.length}`);
    console.log(`galleries: ${galleryDocuments.length}`);
    console.log(`properties: ${propertyDocuments.length}`);
  } catch (error) {
    console.error("Error seeding MongoDB:", error);
    process.exitCode = 1;
  } finally {
    await client.close();
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  void seed();
}

export default seed;
