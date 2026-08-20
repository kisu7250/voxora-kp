import { pgTable, text, serial, timestamp, integer, boolean } from 'drizzle-orm/pg-core';

export const audioHistory = pgTable('audio_history', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  text: text('text').notNull(),
  voiceName: text('voice_name').notNull(),
  voiceId: text('voice_id').notNull(),
  language: text('language').notNull(),
  gender: text('gender').notNull(),
  accent: text('accent').notNull(),
  rate: text('rate').notNull(),
  pitch: text('pitch').notNull(),
  audioUrl: text('audio_url'), // blob url or storage reference / base64 info
  duration: integer('duration').default(0), // in seconds approx
  fileSize: text('file_size').default('1.2 MB'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const ttsProjects = pgTable('tts_projects', {
  id: serial('id').primaryKey(),
  projectName: text('project_name').notNull(),
  scriptContent: text('script_content').notNull(),
  voiceId: text('voice_id').notNull(),
  settings: text('settings').notNull(), // JSON string of pitch, rate, effects
  createdAt: timestamp('created_at').defaultNow().notNull(),
});
