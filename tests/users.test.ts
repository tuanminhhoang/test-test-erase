import { describe, expect, it } from "vitest";
import { type User, createUser } from "../src/users";

describe("createUser", () => {
  it("checks for a created user", () => {
    const user: User = createUser({
      name: "Alice",
      email: "alice@gmail.com",
      address: {
        city: "Paris",
        country: "France",
      },
      skills: ["Python", "JavaScript"],
      avatar: "image.png"
    });

    expect(user).toEqual({
      id: expect.any(Number),
      name: "Alice",
      email: "alice@gmail.com",
      address: {
        city: "Paris",
        country: "France",
      },
      skills: ["Python", "JavaScript"],
      avatar: "image.png",
    });
  });

  it("checks for no address user", () => {
    const user: User = createUser({
      name: "Alice",
      email: "alice@gmail.com",
      skills: ["Python", "JavaScript"],
      avatar: "image.png"
    });

    expect(user.address.city).toBeNull();
    expect(user.address.country).toBeNull();
  });

  it("checks for no avatar user", () => {
    const user: User = createUser({
      name: "Alice",
      email: "alice@gmail.com",
      address: {
        city: "Paris",
        country: "France",
      },
      skills: ["Python", "JavaScript"],
    });
    
    expect(user.avatar).toBeNull();
  });

  it("checks for skill length", () => {
    const user1: User = createUser({
      name: "Alex",
      email: "alex@gmail.com",
      skills: ["Python", "JavaScript", "C++"],
    });

    const user2: User = createUser({
      name: "Max",
      email: "max@gmail.com"
    });

    expect(user1.skills).toHaveLength(3);
    expect(user2.skills).toHaveLength(0);
  });
});

it("checks for multiple Ids", () => {
  const user1: User = createUser({
    name: "Harry",
    email: "harry@gmail.com",
  });

  const user2: User = createUser({
    name: "Ron",
    email: "ron@gmail.com",
  });

  expect(user2.id).toBe(7)
})
