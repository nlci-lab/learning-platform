// The short course "Introduction to Textual Criticism": three parts, eight lessons.
// A lesson with an `id` has a page: src/content/lessons/<id>.yaml, served at learn/introduction/<id>/.
export const INTRO = {
  title: 'Introduction to Textual Criticism',
  path: 'learn/#course',
  parts: [
    { title: 'The question', lessons: [
      { id: 'why-bibles-differ', title: "Why don't our Bibles agree?", minutes: 15 },
      { title: 'How many differences are there, and do they matter?', minutes: 15 },
    ] },
    { title: 'Where the text comes from', lessons: [
      { title: 'How was a book made and copied?', minutes: 20 },
      { title: 'Who are the witnesses?', minutes: 15 },
      { title: 'Which text should a translation follow?', minutes: 15 },
    ] },
    { title: 'What I do', lessons: [
      { title: 'What do I do when I meet a difference?', minutes: 20 },
      { title: 'What is that small number in the Greek text?', minutes: 10 },
      { title: 'What do I tell our readers?', minutes: 15 },
    ] },
  ] as { title: string; lessons: { id?: string; title: string; minutes: number }[] }[],
};
export const LESSONS = INTRO.parts.flatMap((p) => p.lessons);
export const lessonPath = (id: string) => `learn/introduction/${id}/`;
