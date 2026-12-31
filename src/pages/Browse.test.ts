import { expect, test } from "vitest";
import { groupTopics } from "@/pages/Browse";
import type { Topic } from "@/types/types";

// make topics
const t1 = {id:"1", name: "One"}
const t2 = {id:"2", name: "Two"}
const t3 = {id:"3", name: "Three"}

// group into array input
let topicInput: Topic[] = [];
topicInput.push(t1);
topicInput.push(t2);
topicInput.push(t3);

// group into array output
let topicOutput: Topic[][] = [];

// test topics
test("Splits an array into multiple arrays of max length 3", () => {
    expect(groupTopics(topicInput)).toEqual(topicOutput);
});