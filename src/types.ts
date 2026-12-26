export type UserRole = 'student' | 'guru' | 'admin_master';

export type StaffRole = 'guru' | 'admin_master';

export type QuestionType = 'pg' | 'mcma' | 'kategori';

export type ExamTarget = 'eval_p1' | 'eval_p2' | 'eval_p3' | 'eval' | 'eval_prov';

export type ChapterTarget = number | ExamTarget;

export interface ExamPackageMeta {
  id: ExamTarget;
  shortLabel: string;
  title: string;
  subtitle: string;
  sourceLabel: string;
  questionCount: number;
  durationMinutes: number;
}

export interface KategoriStatement {
  text: string;
  answer: 0 | 1;
}

export interface Chapter {
  id: number;
  title: string;
  page: string;
  est: string;
}

export interface TopicInfo {
  ytId: string;
  desc: string;
  tips: string;
}

export interface ChapterImage {
  src: string;
  caption: string;
}

export interface ChapterSection {
  title: string;
  items: string[];
}

export interface ChapterTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface ChapterExample {
  title: string;
  question: string;
  image?: string;
  answer: string;
  explanation: string;
}

export interface ChapterDetail {
  concept: string;
  subtitle?: string;
  points: string[];
  images?: ChapterImage[];
  sections?: ChapterSection[];
  tables?: ChapterTable[];
  examples?: ChapterExample[];
  caseStudy: string;
  misconception: string;
}

export interface BadgeDefinition {
  id: string;
  name: string;
  desc: string;
  iconName:
    | 'footprints'
    | 'leaf'
    | 'stethoscope'
    | 'zap'
    | 'rocket'
    | 'star'
    | 'book'
    | 'medal'
    | 'trophy'
    | 'map'
    | 'globe'
    | 'eye'
    | 'magnet'
    | 'droplets'
    | 'volume'
    | 'sun'
    | 'graduation'
    | 'gem'
    | 'arrowUp'
    | 'crown';
  accent: string;
}

export interface QuizQuestion {
  id: string;
  chapterId: ChapterTarget;
  type: QuestionType;
  indicator: string;
  cognitive: string;
  question: string;
  imageUrl?: string | null;
  // Used by 'pg' and 'mcma'
  options?: string[];
  // Used by 'pg'
  key?: number;
  // Used by 'mcma'
  keys?: number[];
  // Used by 'kategori'
  categories?: [string, string];
  statements?: KategoriStatement[];
  explanation: string;
  isCustom?: boolean;
}

export type QuizAnswerValue = number | number[] | Array<0 | 1 | null> | null;

export interface SchoolChangeLog {
  id: string;
  studentId: string;
  studentName: string;
  username: string;
  previousSchool: string;
  newSchool: string;
  changedAt: string;
  changedBy: 'student' | 'guru' | 'admin_master';
}

export interface StudentProgress {
  xp: number;
  level: number;
  completedChapters: number[];
  quizScores: Record<number, number>;
  examScores?: Partial<Record<ExamTarget, number>>;
  badgesUnlocked: string[];
  lastStudiedChapter: number;
  evalScore: number | null;
  schoolName?: string;
  schoolHistory?: SchoolChangeLog[];
  updatedAt: string;
}

export interface StudentSummary {
  id: string;
  name: string;
  username: string;
  kelas: string;
  schoolName: string;
  hasPassword: boolean;
  createdAt: string;
  progress: StudentProgress;
}

export interface AuthSession {
  token: string;
  role: UserRole;
  user: {
    id: string;
    name: string;
    username: string;
    kelas?: string;
    schoolName?: string;
    adminRole?: string;
  };
  progress?: StudentProgress;
  isGuestPreview?: boolean;
}

export interface AdminAccount {
  id: string;
  username: string;
  name: string;
  role: string;
  schoolName: string;
  createdAt: string;
  lastLogin: string;
}

export interface AppSettings {
  schoolName: string;
  academicYear: string;
  passingScore: number;
  allowStudentRegistration: boolean;
  deletedQuestionIds: string[];
  teacherSchools?: Record<string, string>;
}

export interface QuizAnswerDetail {
  questionId: string;
  type: QuestionType;
  indicator: string;
  answer: QuizAnswerValue;
  correct: boolean;
}

export interface QuizResultRecord {
  id: string;
  studentId: string;
  studentName: string;
  username: string;
  kelas: string;
  schoolName?: string;
  chapterId: ChapterTarget;
  chapterTitle: string;
  score: number;
  correctCount: number;
  wrongCount: number;
  totalQuestions: number;
  details: QuizAnswerDetail[];
  submittedAt: string;
}

export interface GasAllData {
  admins: AdminAccount[];
  students: StudentSummary[];
  quizResults: QuizResultRecord[];
  questions: QuizQuestion[];
  settings: AppSettings;
  schoolChangeLogs?: SchoolChangeLog[];
  syncedAt: string;
}

export interface AuthStatusResponse {
  connected: boolean;
  source: 'gas' | 'cache';
  studentCount: number;
  adminCount: number;
  schoolCount?: number;
  lastSyncedAt: string | null;
}
