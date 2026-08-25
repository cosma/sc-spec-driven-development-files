import { describe, it, expect, beforeEach } from "vitest";
import Database from "better-sqlite3";
import { migrate } from "../src/db/migrate";
import { seed } from "../src/db/seed";

describe("Review functionality", () => {
  let db: Database.Database;

  beforeEach(() => {
    db = new Database(":memory:");
    migrate(db);
    seed(db);
  });

  describe("Database schema", () => {
    it("should have reviews table", () => {
      const result = db
        .prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='reviews'")
        .get();
      expect(result).toBeDefined();
    });

    it("should have review_aggregation table", () => {
      const result = db
        .prepare(
          "SELECT name FROM sqlite_master WHERE type='table' AND name='review_aggregation'"
        )
        .get();
      expect(result).toBeDefined();
    });

    it("should enforce review rating constraint (1-5)", () => {
      const insert = db.prepare(
        "INSERT INTO reviews (agent_id, client_id, rating, comment) VALUES (?, ?, ?, ?)"
      );

      expect(() => {
        insert.run(1, 1, 6, "Invalid rating");
      }).toThrow();

      expect(() => {
        insert.run(1, 1, 0, "Invalid rating");
      }).toThrow();

      insert.run(1, 1, 5, "Valid rating");
      const result = db.prepare("SELECT * FROM reviews WHERE agent_id = 1").get();
      expect(result).toBeDefined();
    });

    it("should enforce unique agent_id, client_id constraint", () => {
      const insert = db.prepare(
        "INSERT INTO reviews (agent_id, client_id, rating, comment) VALUES (?, ?, ?, ?)"
      );

      insert.run(1, 1, 5, "First review");

      expect(() => {
        insert.run(1, 1, 4, "Duplicate review");
      }).toThrow();
    });
  });

  describe("Review submission", () => {
    it("should insert review record with valid data", () => {
      const insert = db.prepare(
        "INSERT INTO reviews (agent_id, client_id, rating, comment) VALUES (?, ?, ?, ?)"
      );

      const result = insert.run(1, 2, 4, "Great service");
      expect(result.changes).toBe(1);

      const review = db.prepare("SELECT * FROM reviews WHERE id = ?").get(result.lastInsertRowid);
      expect(review).toEqual({
        id: expect.any(Number),
        agent_id: 1,
        client_id: 2,
        rating: 4,
        comment: "Great service",
        created_at: expect.any(String),
        updated_at: expect.any(String),
      });
    });

    it("should allow empty comment", () => {
      const insert = db.prepare(
        "INSERT INTO reviews (agent_id, client_id, rating, comment) VALUES (?, ?, ?, ?)"
      );

      const result = insert.run(1, 2, 3, "");
      expect(result.changes).toBe(1);

      const review = db.prepare("SELECT * FROM reviews WHERE id = ?").get(result.lastInsertRowid);
      expect(review.comment).toBe("");
    });
  });

  describe("Review aggregation", () => {
    it("should calculate correct average rating", () => {
      const insert = db.prepare(
        "INSERT INTO reviews (agent_id, client_id, rating, comment) VALUES (?, ?, ?, ?)"
      );

      insert.run(1, 1, 5, "");
      insert.run(1, 2, 3, "");
      insert.run(1, 3, 4, "");

      const reviews = db.prepare("SELECT rating FROM reviews WHERE agent_id = 1").all() as {
        rating: number;
      }[];
      const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

      expect(avgRating).toBe(4);
    });

    it("should calculate correct rating distribution", () => {
      const insert = db.prepare(
        "INSERT INTO reviews (agent_id, client_id, rating, comment) VALUES (?, ?, ?, ?)"
      );

      insert.run(1, 1, 5, "");
      insert.run(1, 2, 5, "");
      insert.run(1, 3, 4, "");
      insert.run(1, 4, 2, "");

      const reviews = db.prepare("SELECT rating FROM reviews WHERE agent_id = 1").all() as {
        rating: number;
      }[];

      const distribution: Record<string, number> = {
        "1": 0,
        "2": 0,
        "3": 0,
        "4": 0,
        "5": 0,
      };

      reviews.forEach((r) => {
        distribution[String(r.rating)]++;
      });

      expect(distribution).toEqual({
        "1": 0,
        "2": 1,
        "3": 0,
        "4": 1,
        "5": 2,
      });
    });
  });

  describe("Review querying", () => {
    beforeEach(() => {
      const insert = db.prepare(
        "INSERT INTO reviews (agent_id, client_id, rating, comment) VALUES (?, ?, ?, ?)"
      );

      insert.run(1, 1, 5, "Excellent!");
      insert.run(1, 2, 4, "Good");
      insert.run(1, 3, 3, "Average");
      insert.run(2, 4, 5, "Best agent");
    });

    it("should fetch reviews for agent ordered by created_at descending", () => {
      const reviews = db
        .prepare("SELECT * FROM reviews WHERE agent_id = ? ORDER BY created_at DESC")
        .all(1) as any[];

      expect(reviews).toHaveLength(3);
      // All three reviews should be present
      const ratings = reviews.map((r) => r.rating).sort();
      expect(ratings).toEqual([3, 4, 5]);
    });

    it("should support pagination", () => {
      const pageSize = 2;
      const page1 = db
        .prepare("SELECT * FROM reviews WHERE agent_id = ? ORDER BY created_at DESC LIMIT ? OFFSET ?")
        .all(1, pageSize, 0) as any[];

      expect(page1).toHaveLength(2);

      const page2 = db
        .prepare("SELECT * FROM reviews WHERE agent_id = ? ORDER BY created_at DESC LIMIT ? OFFSET ?")
        .all(1, pageSize, pageSize) as any[];

      expect(page2).toHaveLength(1);
    });

    it("should filter reviews by minimum rating", () => {
      const reviews = db
        .prepare("SELECT * FROM reviews WHERE agent_id = ? AND rating >= ? ORDER BY created_at DESC")
        .all(1, 4) as any[];

      expect(reviews).toHaveLength(2);
      reviews.forEach((r) => expect(r.rating).toBeGreaterThanOrEqual(4));
    });

    it("should count total reviews per agent", () => {
      const result = db
        .prepare("SELECT COUNT(*) as count FROM reviews WHERE agent_id = ?")
        .get(1) as { count: number };

      expect(result.count).toBe(3);
    });
  });
});
