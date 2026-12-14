// 게시글 형태로 객체 타입 선언
export type Post = {
  id: number;
  title: string;
  content: string;
};

// TODO: DB로 전환
// 샘플 데이터
const posts: Post[] = [
  {
    id: 1,
    title: "React 초보 강의",
    content: "React.js Typescript 로 학습시작",
  },
  {
    id: 2,
    title: "Next.js 초보 강의",
    content: "Next,js 학습시작, 프론트엔드 + 백앤드 프레임워크",
  },
  {
    id: 3,
    title: "자바스크립트 초보 강의",
    content: "자바스크립트 학습시작, 프론트엔드 + 백앤드 프레임워크",
  },
];

// 전체 데이터 반환
export async function getPosts() {
  return posts;
}

// 특정 id의 데이터 반환
export async function getPost(id: number) {
  return posts.find((post) => post.id === id);
}
