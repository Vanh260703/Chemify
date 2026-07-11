import type { User } from "@/types/user";
import type { YearlyCourseDetail, SubCourse, Topic, Lesson, LessonPdf } from "@/types/course";
import type { Order } from "@/types/order";

/** Độ trễ giả lập cho mock API (ms) */
const MOCK_LATENCY = 700;
export const delay = (ms = MOCK_LATENCY) => new Promise((r) => setTimeout(r, ms));

/** HLS stream mẫu cho demo (production: link .m3u8 đã ký từ R2/Bunny) */
export const SAMPLE_HLS = "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8";

/** Bản ghi nội bộ có password — CHỈ dùng cho mock, không lộ ra FE */
interface UserRecord extends User {
  password: string;
}

const users: UserRecord[] = [
  {
    id: "u_student",
    fullName: "Học sinh Demo",
    email: "hocsinh@demo.com",
    phone: "0901234567",
    facebook: "https://facebook.com/hocsinh.demo",
    role: "student",
    password: "123456",
  },
  {
    // Học sinh CHƯA mua khoá nào → test case chưa mua
    id: "u_student_free",
    fullName: "Học sinh Chưa Mua",
    email: "chuamua@demo.com",
    phone: "0902222222",
    role: "student",
    password: "123456",
  },
  {
    id: "u_admin",
    fullName: "Thầy Phạm Thắng",
    email: "admin@demo.com",
    phone: "0900000000",
    role: "admin",
    password: "123456",
    createdAt: "2025-08-01T00:00:00Z",
  },

  // --- Nhân sự / trợ giảng (do admin tạo) ---
  {
    id: "u_teacher1",
    // Trợ giảng đăng nhập bằng USERNAME (hệ thống cấp) — email chỉ để liên hệ/nhận thông tin
    username: "gv001",
    fullName: "Cô Nguyễn Thị Lan",
    email: "co.lan@demo.com",
    phone: "0911111111",
    role: "teacher",
    password: "123456",
    createdAt: "2025-09-10T00:00:00Z",
  },
  {
    id: "u_teacher2",
    username: "gv002",
    fullName: "Thầy Trần Văn Hùng",
    email: "thay.hung@demo.com",
    phone: "0922222222",
    role: "teacher",
    password: "123456",
    createdAt: "2026-01-05T00:00:00Z",
  },

  // --- Học sinh đã mua khoá (dữ liệu cho bảng quản trị) ---
  {
    id: "u_st1",
    fullName: "Nguyễn Văn An",
    email: "an.nguyen@gmail.com",
    phone: "0931111111",
    role: "student",
    password: "123456",
    createdAt: "2026-02-10T00:00:00Z",
    enrollments: [{ courseId: "yc_2k9_2026", enrolledAt: "2026-02-10T00:00:00Z", orderId: "ord_1001" }],
  },
  {
    id: "u_st2",
    fullName: "Trần Thị Bình",
    email: "binh.tran@gmail.com",
    phone: "0932222222",
    role: "student",
    password: "123456",
    createdAt: "2026-03-05T00:00:00Z",
    enrollments: [{ courseId: "yc_2k9_2026", enrolledAt: "2026-03-05T00:00:00Z", orderId: "ord_1002" }],
  },
  {
    id: "u_st3",
    fullName: "Lê Hoàng Cường",
    email: "cuong.le@gmail.com",
    phone: "0933333333",
    role: "student",
    password: "123456",
    createdAt: "2026-03-20T00:00:00Z",
    enrollments: [{ courseId: "yc_2k10_2027", enrolledAt: "2026-03-20T00:00:00Z", orderId: "ord_1003" }],
  },
  {
    id: "u_st4",
    fullName: "Phạm Thị Dung",
    email: "dung.pham@gmail.com",
    phone: "0934444444",
    role: "student",
    password: "123456",
    createdAt: "2026-04-12T00:00:00Z",
    enrollments: [{ courseId: "yc_2k9_2026", enrolledAt: "2026-04-12T00:00:00Z", orderId: "ord_1004" }],
  },
  {
    id: "u_st5",
    fullName: "Vũ Minh Đức",
    email: "duc.vu@gmail.com",
    phone: "0935555555",
    role: "student",
    password: "123456",
    createdAt: "2026-06-28T00:00:00Z",
    // Chưa có enrollment — đơn đang chờ thanh toán
  },
  {
    id: "u_st6",
    fullName: "Đỗ Thị Hoa",
    email: "hoa.do@gmail.com",
    phone: "0936666666",
    role: "student",
    password: "123456",
    createdAt: "2026-05-02T00:00:00Z",
    enrollments: [
      { courseId: "yc_2k9_2026", enrolledAt: "2026-05-02T00:00:00Z", orderId: "ord_1006" },
      { courseId: "yc_2k10_2027", enrolledAt: "2026-05-02T00:00:00Z", orderId: "ord_1007" },
    ],
  },
];

/** Đơn hàng mock — phục vụ bảng quản trị + thống kê doanh thu */
const orders: Order[] = [
  { id: "ord_1001", orderCode: "HOACHEM-2K9-A1B2", userId: "u_st1", courseId: "yc_2k9_2026", amount: 2_500_000, status: "paid", paymentMethod: "sepay", paidAt: "2026-02-10T08:30:00Z", createdAt: "2026-02-10T08:20:00Z" },
  { id: "ord_1002", orderCode: "HOACHEM-2K9-C3D4", userId: "u_st2", courseId: "yc_2k9_2026", amount: 2_500_000, status: "paid", paymentMethod: "sepay", paidAt: "2026-03-05T10:15:00Z", createdAt: "2026-03-05T10:05:00Z" },
  { id: "ord_1003", orderCode: "HOACHEM-2K10-E5F6", userId: "u_st3", courseId: "yc_2k10_2027", amount: 2_200_000, status: "paid", paymentMethod: "sepay", paidAt: "2026-03-20T14:00:00Z", createdAt: "2026-03-20T13:50:00Z" },
  { id: "ord_1004", orderCode: "HOACHEM-2K9-G7H8", userId: "u_st4", courseId: "yc_2k9_2026", amount: 2_500_000, status: "paid", paymentMethod: "sepay", paidAt: "2026-04-12T09:45:00Z", createdAt: "2026-04-12T09:35:00Z" },
  { id: "ord_1006", orderCode: "HOACHEM-2K9-I9J0", userId: "u_st6", courseId: "yc_2k9_2026", amount: 2_500_000, status: "paid", paymentMethod: "sepay", paidAt: "2026-05-02T16:20:00Z", createdAt: "2026-05-02T16:10:00Z" },
  { id: "ord_1007", orderCode: "HOACHEM-2K10-K1L2", userId: "u_st6", courseId: "yc_2k10_2027", amount: 2_200_000, status: "paid", paymentMethod: "sepay", paidAt: "2026-05-02T16:22:00Z", createdAt: "2026-05-02T16:11:00Z" },
  { id: "ord_1005", orderCode: "HOACHEM-2K10-M3N4", userId: "u_st5", courseId: "yc_2k10_2027", amount: 2_200_000, status: "pending", paymentMethod: "sepay", createdAt: "2026-06-28T20:00:00Z" },
  { id: "ord_1008", orderCode: "HOACHEM-2K9-O5P6", userId: "u_student", courseId: "yc_2k9_2026", amount: 2_500_000, status: "pending", paymentMethod: "sepay", createdAt: "2026-06-29T19:30:00Z" },
];

/** Bỏ password trước khi trả ra ngoài */
export function toPublicUser(u: UserRecord): User {
  return {
    id: u.id,
    username: u.username,
    fullName: u.fullName,
    email: u.email,
    phone: u.phone,
    facebook: u.facebook,
    role: u.role,
    enrollments: u.enrollments,
    createdAt: u.createdAt,
    updatedAt: u.updatedAt,
  };
}

/** Tạo nhanh danh sách bài giảng cho mock (đúng type Lesson trong schema) */
function makeLessons(prefix: string, n: number): Lesson[] {
  return Array.from({ length: n }, (_, i) => ({
    id: `${prefix}_l${i + 1}`,
    title: `Bài ${i + 1}: Bài giảng trọng tâm`,
    order: i + 1,
    videoDuration: 3600 + (i % 3) * 900, // 60 / 75 / 90 phút
    maxViews: 100,
    isFreePreview: i === 0, // bài đầu mỗi chuyên đề cho học thử
    pdfFiles: [
      { name: "Lý thuyết trọng tâm.pdf", category: "lythuyet" },
      { name: "Bài tập tự luyện.pdf", category: "baitap" },
      { name: "Đáp án chi tiết.pdf", category: "chuabai" },
    ],
  }));
}

/** Khoá học năm — đúng cấu trúc YearlyCourse → SubCourse → Topic → Lesson */
const course2k9: YearlyCourseDetail = {
  id: "yc_2k9_2026",
  title: "LIVEVIP 2K9 — Toàn diện 2026",
  year: 2026,
  targetYear: "2k9",
  price: 2_500_000,
  description:
    "Khoá học Hoá học toàn diện cho học sinh 2k9: học theo chuyên đề, luyện đề thực chiến, bứt phá 9+.",
  isPublished: true,
  isFeatured: true,
  createdBy: "u_admin",
  subCourses: [
    {
      id: "sc_chuyende",
      title: "Chuyên đề nền tảng",
      order: 1,
      topics: [
        { id: "tp_ct1", title: "Chương 1: Cấu tạo nguyên tử", order: 1, lessons: makeLessons("ct1", 6) },
        { id: "tp_ct2", title: "Chương 2: Bảng tuần hoàn", order: 2, lessons: makeLessons("ct2", 5) },
      ],
    },
    {
      id: "sc_vdc",
      title: "Vận dụng cao 9+",
      order: 2,
      topics: [
        { id: "tp_vdc1", title: "Bài toán đồ thị", order: 1, lessons: makeLessons("vdc1", 4) },
        { id: "tp_vdc2", title: "Bài toán biện luận", order: 2, lessons: makeLessons("vdc2", 4) },
      ],
    },
    {
      id: "sc_tongon",
      title: "Tổng ôn toàn diện",
      order: 3,
      topics: [{ id: "tp_to1", title: "Hệ thống lý thuyết", order: 1, lessons: makeLessons("to1", 8) }],
    },
    {
      id: "sc_luyende",
      title: "Luyện đề thực chiến",
      order: 4,
      topics: [{ id: "tp_ld1", title: "Bộ đề chuẩn cấu trúc", order: 1, lessons: makeLessons("ld1", 10) }],
    },
  ],
};

const course2k10: YearlyCourseDetail = {
  id: "yc_2k10_2027",
  title: "LIVEVIP 2K10 — Nền tảng 2027",
  year: 2027,
  targetYear: "2k10",
  price: 2_200_000,
  description:
    "Khoá học Hoá học nền tảng cho học sinh 2k10: xây gốc vững chắc từ lớp 10–11, sẵn sàng bứt phá.",
  isPublished: true,
  isFeatured: true,
  createdBy: "u_admin",
  subCourses: [
    {
      id: "sc10_nentang",
      title: "Nền tảng Hoá 10",
      order: 1,
      topics: [
        { id: "tp10_nt1", title: "Chương 1: Thành phần nguyên tử", order: 1, lessons: makeLessons("x10nt1", 5) },
        { id: "tp10_nt2", title: "Chương 2: Liên kết hoá học", order: 2, lessons: makeLessons("x10nt2", 4) },
      ],
    },
    {
      id: "sc10_huuco",
      title: "Hoá hữu cơ cơ bản",
      order: 2,
      topics: [{ id: "tp10_hc1", title: "Đại cương hữu cơ", order: 1, lessons: makeLessons("x10hc1", 6) }],
    },
    {
      id: "sc10_luyentap",
      title: "Luyện tập theo chương",
      order: 3,
      topics: [{ id: "tp10_lt1", title: "Bài tập nền tảng", order: 1, lessons: makeLessons("x10lt1", 8) }],
    },
  ],
};

/** Khoá NHÁP (chưa xuất bản) — demo trạng thái "Ẩn" ở admin; KHÔNG hiện với học sinh.
 *  Đang soạn dở: mới có 1 khoá nhỏ + 1 chương + vài bài. */
const courseDraft2k11: YearlyCourseDetail = {
  id: "yc_2k11_2028",
  title: "LIVEVIP 2K11 — Nền tảng 2028",
  year: 2028,
  targetYear: "2k11",
  price: 2_000_000,
  description:
    "Khoá Hoá nền tảng cho học sinh 2k11 — đang soạn nội dung, dự kiến mở bán cuối năm.",
  isPublished: false, // NHÁP
  isFeatured: false,
  createdBy: "u_admin",
  subCourses: [
    {
      id: "sc11_nentang",
      title: "Nền tảng Hoá 10",
      order: 1,
      topics: [
        { id: "tp11_nt1", title: "Chương 1: Mở đầu hoá học", order: 1, lessons: makeLessons("x11nt1", 3) },
      ],
    },
  ],
};

/** Tất cả khoá năm, theo thứ tự ưu tiên: lớp lớn nhất / gần thi đại học nhất đứng đầu
 *  (2k9 thi năm nay → ưu tiên trước 2k10). Khoá nháp để cuối. */
const allCourses: YearlyCourseDetail[] = [course2k9, course2k10, courseDraft2k11];

export const db = {
  users: {
    findByEmail: (email: string) =>
      users.find((u) => u.email.toLowerCase() === email.toLowerCase()),

    /** Đăng nhập: học sinh/admin bằng EMAIL; trợ giảng CHỈ bằng USERNAME (gv001…) —
     *  email của trợ giảng chỉ để liên hệ/quên mật khẩu, KHÔNG đăng nhập được (khách chốt). */
    findByIdentifier: (identifier: string) => {
      const idLower = identifier.trim().toLowerCase();
      return users.find((u) =>
        u.role === "teacher"
          ? u.username?.toLowerCase() === idLower
          : u.email.toLowerCase() === idLower,
      );
    },

    findById: (id: string) => users.find((u) => u.id === id),

    /** Danh sách học sinh (cho bảng quản trị) */
    getStudents: (): User[] => users.filter((u) => u.role === "student").map(toPublicUser),

    /** Danh sách nhân sự: chủ (admin) + trợ giảng (teacher) */
    getStaff: (): User[] => users.filter((u) => u.role !== "student").map(toPublicUser),

    /** Tạo nhân sự mới (admin thêm trợ giảng). ✅ Đã chốt với khách:
     *  hệ thống cấp USERNAME (gv001, gv002…) + mật khẩu, gửi về email cá nhân;
     *  trợ giảng đăng nhập bằng username, email chỉ để liên hệ. Mock sinh sẵn cả hai. */
    createStaff: (data: { fullName: string; email: string; phone?: string }): User => {
      // Username kế tiếp theo số lớn nhất hiện có (gv001 → gv002 → …)
      const maxNum = users.reduce((m, u) => {
        const n = Number(u.username?.match(/^gv(\d+)$/)?.[1] ?? 0);
        return Math.max(m, n);
      }, 0);
      const record: UserRecord = {
        id: "u_tc_" + Math.random().toString(36).slice(2, 8),
        username: "gv" + String(maxNum + 1).padStart(3, "0"),
        role: "teacher",
        createdAt: new Date().toISOString(),
        password: Math.random().toString(36).slice(2, 10), // tạm — BE thật sinh & gửi email
        ...data,
      };
      users.push(record);
      return toPublicUser(record);
    },

    /** Cấp enrollment cho user sau khi thanh toán thành công (orderId trỏ về đơn đã trả) */
    enroll: (userId: string, courseId: string, orderId?: string): User | null => {
      const user = users.find((u) => u.id === userId);
      if (!user) return null;
      if (!user.enrollments) user.enrollments = [];
      const already = user.enrollments.some((e) => e.courseId === courseId);
      if (!already) {
        user.enrollments.push({
          courseId,
          enrolledAt: new Date().toISOString(),
          orderId: orderId ?? "ord_mock_" + Math.random().toString(36).slice(2, 8),
        });
      }
      return toPublicUser(user);
    },

    create: (data: { fullName: string; email: string; phone?: string; password: string }) => {
      const record: UserRecord = {
        id: "u_" + Math.random().toString(36).slice(2, 8),
        role: "student",
        ...data,
      };
      users.push(record);
      return record;
    },

    /** Học sinh tự cập nhật hồ sơ (tên / SĐT / Facebook) */
    update: (
      userId: string,
      patch: { fullName?: string; phone?: string; facebook?: string },
    ): UserRecord | null => {
      const user = users.find((u) => u.id === userId);
      if (!user) return null;
      if (patch.fullName !== undefined) user.fullName = patch.fullName;
      user.phone = patch.phone; // gửi rỗng => xoá
      user.facebook = patch.facebook; // gửi rỗng => xoá
      user.updatedAt = new Date().toISOString();
      return user;
    },
  },

  courses: {
    /** Tất cả khoá năm — cho khu quản trị (gồm cả khoá NHÁP chưa xuất bản) */
    getAll: (): YearlyCourseDetail[] => allCourses,

    /** Khoá năm ĐÃ XUẤT BẢN — cho trang học sinh (ẩn khoá nháp) */
    getPublished: (): YearlyCourseDetail[] => allCourses.filter((c) => c.isPublished),

    /** Khoá năm ưu tiên hiển thị nổi bật (đầu danh sách) */
    getFeatured: (): YearlyCourseDetail => allCourses[0],

    /** Tạo khoá năm mới (admin) — mặc định NHÁP (chưa xuất bản), nội dung rỗng */
    createCourse: (
      createdBy: string,
      data: {
        title: string;
        targetYear: string;
        year: number;
        price: number;
        description: string;
        isFeatured?: boolean;
        thumbnail?: string;
      },
    ): YearlyCourseDetail => {
      const course: YearlyCourseDetail = {
        id: "yc_" + Math.random().toString(36).slice(2, 8),
        title: data.title,
        year: data.year,
        targetYear: data.targetYear,
        price: data.price,
        description: data.description,
        thumbnail: data.thumbnail,
        isPublished: false, // nháp — admin xuất bản sau khi dựng xong nội dung
        isFeatured: data.isFeatured ?? false,
        createdBy,
        subCourses: [],
      };
      allCourses.push(course);
      return course;
    },

    /** Sửa metadata khoá năm (admin) — gồm giá & bật/tắt xuất bản */
    updateCourse: (
      courseId: string,
      patch: {
        title?: string;
        targetYear?: string;
        year?: number;
        price?: number;
        description?: string;
        isFeatured?: boolean;
        isPublished?: boolean;
        thumbnail?: string;
      },
    ): YearlyCourseDetail | null => {
      const course = allCourses.find((c) => c.id === courseId);
      if (!course) return null;
      if (patch.title !== undefined) course.title = patch.title;
      if (patch.targetYear !== undefined) course.targetYear = patch.targetYear;
      if (patch.year !== undefined) course.year = patch.year;
      if (patch.price !== undefined) course.price = patch.price;
      if (patch.description !== undefined) course.description = patch.description;
      if (patch.isFeatured !== undefined) course.isFeatured = patch.isFeatured;
      if (patch.isPublished !== undefined) course.isPublished = patch.isPublished;
      if (patch.thumbnail !== undefined) course.thumbnail = patch.thumbnail; // giữ ảnh cũ nếu không đổi
      return course;
    },

    /** Tìm 1 khoá năm theo id */
    getById: (id: string) => allCourses.find((c) => c.id === id) ?? null,

    /** Chi tiết 1 khoá nhỏ + khoá năm chứa nó (tìm xuyên mọi khoá) */
    getSubCourse: (id: string) => {
      for (const course of allCourses) {
        const subCourse = course.subCourses.find((sc) => sc.id === id);
        if (subCourse) return { course, subCourse };
      }
      return null;
    },

    /** Tìm 1 bài giảng + ngữ cảnh chứa nó (tìm xuyên mọi khoá) */
    findLesson: (lessonId: string) => {
      for (const course of allCourses) {
        for (const subCourse of course.subCourses) {
          for (const topic of subCourse.topics) {
            const lesson = topic.lessons.find((l) => l.id === lessonId);
            if (lesson) return { course, subCourse, topic, lesson };
          }
        }
      }
      return null;
    },

    /** Thêm khoá nhỏ vào 1 khoá năm (admin) */
    addSubCourse: (courseId: string, data: { title: string }): SubCourse | null => {
      const course = allCourses.find((c) => c.id === courseId);
      if (!course) return null;
      const sub: SubCourse = {
        id: "sc_" + Math.random().toString(36).slice(2, 8),
        title: data.title,
        order: course.subCourses.length + 1,
        topics: [],
      };
      course.subCourses.push(sub);
      return sub;
    },

    /** Thêm chương vào 1 khoá nhỏ (admin) */
    addTopic: (subCourseId: string, data: { title: string }): Topic | null => {
      for (const course of allCourses) {
        const sub = course.subCourses.find((sc) => sc.id === subCourseId);
        if (!sub) continue;
        const topic: Topic = {
          id: "tp_" + Math.random().toString(36).slice(2, 8),
          title: data.title,
          order: sub.topics.length + 1,
          lessons: [],
        };
        sub.topics.push(topic);
        return topic;
      }
      return null;
    },

    /** Thêm bài giảng vào 1 chương (admin) */
    addLesson: (
      topicId: string,
      data: {
        title: string;
        videoDuration: number;
        isFreePreview: boolean;
        pdfFiles: LessonPdf[];
        videoKey?: string;
      },
    ): Lesson | null => {
      for (const course of allCourses) {
        for (const sub of course.subCourses) {
          const topic = sub.topics.find((t) => t.id === topicId);
          if (!topic) continue;
          const lesson: Lesson = {
            id: "ls_" + Math.random().toString(36).slice(2, 8),
            title: data.title,
            order: topic.lessons.length + 1,
            videoDuration: data.videoDuration,
            maxViews: 100, // mặc định (chưa có ô nhập lượt xem ở MVP)
            isFreePreview: data.isFreePreview,
            pdfFiles: data.pdfFiles,
            videoKey: data.videoKey, // demo: placeholder tên file; prod: GUID Bunny / key R2
          };
          topic.lessons.push(lesson);
          return lesson;
        }
      }
      return null;
    },

    /** Sửa 1 bài giảng (admin) — thay tiêu đề, thời lượng, học thử, video, PDF */
    updateLesson: (
      lessonId: string,
      data: {
        title: string;
        videoDuration: number;
        isFreePreview: boolean;
        pdfFiles: LessonPdf[];
        videoKey?: string;
      },
    ): Lesson | null => {
      for (const course of allCourses) {
        for (const sub of course.subCourses) {
          for (const topic of sub.topics) {
            const lesson = topic.lessons.find((l) => l.id === lessonId);
            if (!lesson) continue;
            lesson.title = data.title;
            lesson.videoDuration = data.videoDuration;
            lesson.isFreePreview = data.isFreePreview;
            lesson.pdfFiles = data.pdfFiles;
            lesson.videoKey = data.videoKey;
            return lesson;
          }
        }
      }
      return null;
    },
  },

  /** Tiến độ học, lưu theo (userId, lessonId) — mock in-memory server-side */
  progress: (() => {
    type Entry = { viewCount: number; positionSec: number; isCompleted: boolean };
    const store = new Map<string, Entry>();
    const key = (userId: string, lessonId: string) => `${userId}:${lessonId}`;

    // Grace window 15p — giả lập Redis `watch:{userId}:{lessonId}` TTL 900s của BE thật:
    // gọi lại watch-session trong 15p (refresh trang, mở tab mới) → KHÔNG trừ thêm lượt.
    // (FE còn lớp cache client 15p trong useWatchSession — đây là lớp server, sống qua F5.)
    const GRACE_MS = 15 * 60 * 1000;
    const graceUntil = new Map<string, number>(); // key → thời điểm hết grace (epoch ms)

    // Seed vài tiến độ mẫu để màn admin/teacher xem tiến độ có dữ liệu (BE thật lấy từ MongoDB).
    const seed = (userId: string, lessonId: string, viewCount: number, positionSec: number, isCompleted: boolean) =>
      store.set(key(userId, lessonId), { viewCount, positionSec, isCompleted });
    // u_st1 (An) — đang học chương 1: xong 4 bài, dở bài 5
    seed("u_st1", "ct1_l1", 2, 3600, true);
    seed("u_st1", "ct1_l2", 1, 4500, true);
    seed("u_st1", "ct1_l3", 3, 3600, true);
    seed("u_st1", "ct1_l4", 1, 4500, true);
    seed("u_st1", "ct1_l5", 2, 1200, false);
    // u_st2 (Bình) — học chăm: xong cả chương 1 + 3 bài chương 2
    for (let i = 1; i <= 6; i++) seed("u_st2", `ct1_l${i}`, 1, 3600, true);
    for (let i = 1; i <= 3; i++) seed("u_st2", `ct2_l${i}`, 1, 3600, true);
    seed("u_st2", "ct2_l4", 1, 900, false);
    // u_st4 (Dung) — mới bắt đầu
    seed("u_st4", "ct1_l1", 1, 3600, true);
    seed("u_st4", "ct1_l2", 1, 600, false);
    // u_st6 (Hoa) — học cả 2 khoá
    seed("u_st6", "ct1_l1", 1, 3600, true);
    seed("u_st6", "ct1_l2", 2, 3600, true);
    seed("u_st6", "x10nt1_l1", 1, 3600, true);
    seed("u_st6", "x10nt1_l2", 1, 1500, false);
    // u_st3 (Cường, khoá 2k10) — xong 3 bài đầu
    for (let i = 1; i <= 3; i++) seed("u_st3", `x10nt1_l${i}`, 1, 3600, true);
    seed("u_st3", "x10nt1_l4", 2, 800, false);

    return {
      get: (userId: string, lessonId: string): Entry =>
        store.get(key(userId, lessonId)) ?? { viewCount: 0, positionSec: 0, isCompleted: false },

      /** Trừ 1 lượt xem; trả về số lượt còn lại, hoặc null nếu đã hết.
       *  Trong grace window 15p → dùng lại phiên cũ, không trừ thêm. */
      consumeView: (userId: string, lessonId: string, maxViews: number): number | null => {
        const k = key(userId, lessonId);
        const e = store.get(k) ?? { viewCount: 0, positionSec: 0, isCompleted: false };
        // Còn trong grace → không trừ (kể cả vừa dùng lượt cuối — phiên đó đã "trả tiền")
        if ((graceUntil.get(k) ?? 0) > Date.now()) return maxViews - e.viewCount;
        if (e.viewCount >= maxViews) return null;
        e.viewCount += 1;
        store.set(k, e);
        graceUntil.set(k, Date.now() + GRACE_MS);
        return maxViews - e.viewCount;
      },

      /** Lưu vị trí xem dở; chốt isCompleted 1 chiều khi đạt >= 80% */
      save: (userId: string, lessonId: string, positionSec: number, completed: boolean) => {
        const k = key(userId, lessonId);
        const e = store.get(k) ?? { viewCount: 0, positionSec: 0, isCompleted: false };
        e.positionSec = positionSec;
        e.isCompleted = e.isCompleted || completed;
        store.set(k, e);
        return e;
      },
    };
  })(),

  orders: {
    /** Tất cả đơn hàng, mới nhất lên đầu */
    getAll: (): Order[] =>
      [...orders].sort(
        (a, b) => new Date(b.createdAt ?? 0).getTime() - new Date(a.createdAt ?? 0).getTime(),
      ),

    findById: (id: string) => orders.find((o) => o.id === id) ?? null,

    /** Tạo đơn ĐÃ thanh toán — luồng mock-confirm demo (để admin thấy đơn + doanh thu).
     *  BE thật: POST /api/orders tạo `pending` → webhook Sepay chốt `paid`. */
    createPaid: (userId: string, courseId: string, amount: number): Order => {
      const now = new Date().toISOString();
      const order: Order = {
        id: "ord_" + Math.random().toString(36).slice(2, 8),
        orderCode: "HOACHEM-MOCK-" + Math.random().toString(36).slice(2, 6).toUpperCase(),
        userId,
        courseId,
        amount,
        status: "paid",
        paymentMethod: "mock",
        paidAt: now,
        createdAt: now,
      };
      orders.push(order);
      return order;
    },

    /** Admin xác nhận đã nhận tiền: chốt paid + cấp enrollment cho học sinh */
    markPaid: (orderId: string): Order | null => {
      const order = orders.find((o) => o.id === orderId);
      if (!order) return null;
      if (order.status !== "paid") {
        order.status = "paid";
        order.paidAt = new Date().toISOString();
        db.users.enroll(order.userId, order.courseId, order.id);
      }
      return order;
    },
  },

  /** Số liệu tổng hợp cho dashboard quản trị */
  admin: {
    getStats: () => {
      const studentList = users.filter((u) => u.role === "student");
      const paid = orders.filter((o) => o.status === "paid");
      const pending = orders.filter((o) => o.status === "pending");
      const revenue = paid.reduce((s, o) => s + o.amount, 0);
      const enrollmentCount = users.reduce((n, u) => n + (u.enrollments?.length ?? 0), 0);

      // Doanh thu 6 tháng gần nhất (gộp theo tháng đơn đã thanh toán)
      const now = new Date();
      const revenueByMonth = Array.from({ length: 6 }, (_, idx) => {
        const d = new Date(now.getFullYear(), now.getMonth() - (5 - idx), 1);
        const total = paid
          .filter((o) => {
            if (!o.paidAt) return false;
            const pd = new Date(o.paidAt);
            return pd.getFullYear() === d.getFullYear() && pd.getMonth() === d.getMonth();
          })
          .reduce((s, o) => s + o.amount, 0);
        return { label: `T${d.getMonth() + 1}`, total };
      });

      return {
        revenue,
        studentCount: studentList.length,
        orderCount: orders.length,
        paidCount: paid.length,
        pendingCount: pending.length,
        courseCount: allCourses.filter((c) => c.isPublished).length,
        enrollmentCount,
        revenueByMonth,
      };
    },

    /** Tiến độ rút gọn 1 học sinh (cho cột % ở bảng học sinh) */
    studentProgressStat: (userId: string): { done: number; total: number; percent: number } => {
      const user = users.find((u) => u.id === userId);
      let total = 0;
      let done = 0;
      for (const e of user?.enrollments ?? []) {
        const course = allCourses.find((c) => c.id === e.courseId);
        if (!course) continue;
        for (const sc of course.subCourses)
          for (const t of sc.topics)
            for (const l of t.lessons) {
              total += 1;
              if (db.progress.get(userId, l.id).isCompleted) done += 1;
            }
      }
      return { done, total, percent: total ? Math.round((done / total) * 100) : 0 };
    },

    /** Tiến độ chi tiết 1 học sinh trên các khoá đã mua — cho màn admin/teacher xem chi tiết.
     *  BE thật: query lesson_progress theo userId, gộp theo cây khoá (xem DATABASE_SCHEMA.md). */
    getStudentProgress: (userId: string) => {
      const user = users.find((u) => u.id === userId);
      if (!user) return null;

      const courses = (user.enrollments ?? [])
        .map((e) => allCourses.find((c) => c.id === e.courseId))
        .filter((c): c is YearlyCourseDetail => !!c)
        .map((course) => {
          let total = 0;
          let done = 0;
          let viewsUsed = 0;
          const subCourses = course.subCourses.map((sc) => {
            let scTotal = 0;
            let scDone = 0;
            const topics = sc.topics.map((t) => ({
              id: t.id,
              title: t.title,
              lessons: t.lessons.map((l) => {
                const p = db.progress.get(userId, l.id);
                total += 1;
                scTotal += 1;
                if (p.isCompleted) {
                  done += 1;
                  scDone += 1;
                }
                viewsUsed += p.viewCount;
                return {
                  id: l.id,
                  title: l.title,
                  isCompleted: p.isCompleted,
                  viewCount: p.viewCount,
                  maxViews: l.maxViews,
                  positionSec: p.positionSec,
                  videoDuration: l.videoDuration,
                };
              }),
            }));
            return { id: sc.id, title: sc.title, done: scDone, total: scTotal, topics };
          });
          return {
            id: course.id,
            title: course.title,
            targetYear: course.targetYear,
            done,
            total,
            percent: total ? Math.round((done / total) * 100) : 0,
            viewsUsed,
            subCourses,
          };
        });

      const total = courses.reduce((s, c) => s + c.total, 0);
      const done = courses.reduce((s, c) => s + c.done, 0);
      return {
        user: toPublicUser(user),
        done,
        total,
        percent: total ? Math.round((done / total) * 100) : 0,
        courses,
      };
    },
  },
};
