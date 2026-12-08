import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: {
    absolute: "Join the Helena Ham Radio Club | CCARC",
    template: "%s | CCARC | N7RB Helena, Montana",
  },
  description: "Join the Capital City Amateur Radio Club in Helena, Montana. Apply for membership, ask a beginner question, or get in touch with the club.",
  path: "/join-contact",
});

export default function JoinContactLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
