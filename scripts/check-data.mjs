import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const source = readFileSync(new URL("../data.js", import.meta.url), "utf8");
const data = runInNewContext(`${source}\nQUIZ_DATA;`, Object.create(null));

const errors = [];
const assert = (condition, message) => {
  if (!condition) errors.push(message);
};
const unique = (values) => new Set(values).size === values.length;

assert(Array.isArray(data.professions), "professions must be an array");
assert(data.domains && typeof data.domains === "object", "domains must be an object");

const domainIds = Object.keys(data.domains || {});
assert(unique(data.professions.map((p) => p.id)), "profession IDs must be unique");

for (const profession of data.professions || []) {
  assert(typeof profession.id === "string" && profession.id.length > 0, "profession ID is required");
  assert(Array.isArray(profession.domains), `profession ${profession.id} must list domains`);
  for (const id of profession.domains || []) {
    assert(Boolean(data.domains[id]), `profession ${profession.id} references unknown domain ${id}`);
  }
}

for (const domainId of domainIds) {
  const domain = data.domains[domainId];
  const branches = Array.isArray(domain.tree) ? domain.tree : [];
  const questions = Array.isArray(domain.questions) ? domain.questions : [];
  const branchIds = branches.map((branch) => branch.id);
  const topicIds = branches.flatMap((branch) => branch.children || []);
  const questionIds = questions.map((question) => question.id);

  assert(typeof domain.label === "string" && domain.label.length > 0, `domain ${domainId} needs a label`);
  assert(branches.length > 0, `domain ${domainId} needs at least one branch`);
  assert(questions.length > 0, `domain ${domainId} needs at least one question`);
  assert(unique(branchIds), `domain ${domainId} has duplicate branch IDs`);
  assert(unique(topicIds), `domain ${domainId} has duplicate topic IDs`);
  assert(unique(questionIds), `domain ${domainId} has duplicate question IDs`);

  const branchSet = new Set(branchIds);
  const topicSet = new Set(topicIds);

  for (const question of questions) {
    const prefix = `domain ${domainId}, question ${question.id || "(missing id)"}`;
    assert(typeof question.id === "string" && question.id.length > 0, `${prefix}: ID is required`);
    assert(branchSet.has(question.parent), `${prefix}: parent branch does not exist`);
    assert(topicSet.has(question.topic), `${prefix}: topic does not exist`);

    const parent = branches.find((branch) => branch.id === question.parent);
    assert(Boolean(parent?.children?.includes(question.topic)), `${prefix}: topic is not a child of parent`);
    assert(Number.isInteger(question.difficulty) && question.difficulty >= 1 && question.difficulty <= 5,
      `${prefix}: difficulty must be an integer from 1 to 5`);
    assert(typeof question.prompt === "string" && question.prompt.trim().length > 0,
      `${prefix}: prompt is required`);
    assert(Array.isArray(question.choices) && question.choices.length >= 2,
      `${prefix}: at least two choices are required`);
    assert(unique(question.choices), `${prefix}: choices must be distinct`);
    assert(Number.isInteger(question.answer) && question.answer >= 0 && question.answer < (question.choices || []).length,
      `${prefix}: answer must be a valid zero-based choice index`);
    assert(typeof question.concept === "string" && question.concept.trim().length > 0,
      `${prefix}: concept is required`);
  }
}

if (errors.length) {
  console.error(`Question-bank validation failed with ${errors.length} issue(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  const total = domainIds.reduce((sum, id) => sum + data.domains[id].questions.length, 0);
  console.log(`Question-bank structure is valid: ${domainIds.length} domains, ${total} questions.`);
}
