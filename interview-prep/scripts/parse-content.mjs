import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..', '..');

const questionsMd = readFileSync(join(root, 'interview-questions.md'), 'utf-8');
const answersMd = readFileSync(join(root, 'interview-answers.md'), 'utf-8');

function parseQuestions(md) {
  const sections = [];
  let currentSection = null;
  let currentSubsection = null;

  const lines = md.split('\n').map((l) => l.replace(/\r$/, ''));
  for (const line of lines) {
    const sectionMatch = line.match(/^## (\d+)\.\s+(.+)$/);
    if (sectionMatch) {
      currentSection = {
        id: parseInt(sectionMatch[1], 10),
        title: sectionMatch[2].trim(),
        subsections: [],
        questions: [],
        extraContent: '',
      };
      sections.push(currentSection);
      currentSubsection = null;
      continue;
    }

    if (!currentSection) continue;

    const subsectionMatch = line.match(/^### (.+)$/);
    if (subsectionMatch) {
      currentSubsection = subsectionMatch[1].trim();
      continue;
    }

    const questionMatch = line.match(/^(\d+)\.\s+(.+)$/);
    if (questionMatch) {
      if (currentSubsection === 'How to use this file') continue;

      const num = parseInt(questionMatch[1], 10);
      const rawText = questionMatch[2].trim();
      const starred = rawText.includes('★');
      const trap = /\(trap\)/i.test(rawText);
      const text = rawText
        .replace(/★+/g, '')
        .replace(/\(trap\)/gi, '')
        .replace(/\s+/g, ' ')
        .trim();

      currentSection.questions.push({
        number: num,
        text,
        starred,
        trap,
        subsection: currentSubsection,
      });
      continue;
    }

    if (line.startsWith('|') && currentSection.id === 14) {
      currentSection.extraContent += line + '\n';
    }
  }

  return sections;
}

function parseAnswers(md) {
  const answers = new Map();
  const section14Content = [];

  const lines = md.split('\n').map((l) => l.replace(/\r$/, ''));
  let currentKey = null;
  let buffer = [];
  let inSection14 = false;

  function flush() {
    if (currentKey !== null) {
      answers.set(currentKey, buffer.join('\n').trim());
    } else if (inSection14 && buffer.length) {
      section14Content.push(buffer.join('\n').trim());
    }
    buffer = [];
  }

  for (const line of lines) {
    const sectionMatch = line.match(/^## (\d+)\.\s+(.+)$/);
    if (sectionMatch) {
      flush();
      currentKey = null;
      inSection14 = parseInt(sectionMatch[1], 10) === 14;
      if (inSection14) buffer = [];
      continue;
    }

    const answerMatch = line.match(/^### (\d+)\.\s+(.+)$/);
    if (answerMatch) {
      flush();
      currentKey = parseInt(answerMatch[1], 10);
      inSection14 = false;
      continue;
    }

    if (inSection14 && currentKey === null) {
      if (line.trim() && !line.startsWith('---')) {
        buffer.push(line);
      }
      continue;
    }

    if (currentKey !== null) {
      buffer.push(line);
    }
  }
  flush();

  return { answers, section14Content: section14Content.join('\n\n') };
}

const questionSections = parseQuestions(questionsMd);
const { answers, section14Content } = parseAnswers(answersMd);

const allQuestions = [];
const sections = questionSections.map((section) => {
  const questions = section.questions.map((q) => {
    const item = {
      ...q,
      sectionId: section.id,
      sectionTitle: section.title,
      answer: answers.get(q.number) || '',
      hasAnswer: answers.has(q.number),
    };
    allQuestions.push(item);
    return item;
  });

  return {
    id: section.id,
    title: section.title,
    questions,
    extraContent:
      section.id === 14
        ? [section.extraContent, section14Content].filter(Boolean).join('\n\n')
        : section.extraContent || undefined,
  };
});

const data = {
  meta: {
    title: 'Interview Question Bank',
    subtitle: 'Complete Q&A from resume-backed interview prep',
    totalQuestions: allQuestions.length,
    totalWithAnswers: allQuestions.filter((q) => q.hasAnswer).length,
    generatedAt: new Date().toISOString(),
  },
  intro: questionsMd.split('---')[0].trim(),
  sections,
  allQuestions,
};

const outPath = join(__dirname, '..', 'src', 'data', 'interview-data.json');
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, JSON.stringify(data, null, 2));
console.log(`Parsed ${data.meta.totalQuestions} questions (${data.meta.totalWithAnswers} with answers)`);
console.log(`Written to ${outPath}`);
