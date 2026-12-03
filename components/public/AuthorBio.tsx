import Image from "next/image";
import Link from "next/link";
import { AUTHOR_PROFILE, POST_AUTHOR } from "@/lib/utils";

interface AuthorBioProps {
  name?: string;
  role?: string;
  bio?: string;
}

export default function AuthorBio({
  name = POST_AUTHOR,
  role = AUTHOR_PROFILE.role,
  bio = AUTHOR_PROFILE.bio,
}: AuthorBioProps) {
  return (
    <div className="my-10 p-6 sm:p-8 bg-neutral-50 rounded-lg border border-neutral-100 flex flex-col sm:flex-row items-start sm:items-center gap-5">
      <div className="relative w-16 h-16 rounded-full overflow-hidden shrink-0 border border-neutral-200 bg-neutral-900 text-white flex items-center justify-center font-serif text-xl">
        {AUTHOR_PROFILE.photo ? (
          <Image src={AUTHOR_PROFILE.photo} alt={name} fill sizes="64px" className="object-cover" />
        ) : (
          name.split(" ").map((part) => part[0]).join("")
        )}
      </div>
      <div>
        <div className="flex flex-wrap items-center gap-2 mb-1">
          <h3 className="font-semibold text-neutral-900 text-base">
            <Link href={AUTHOR_PROFILE.path} className="hover:underline">
              {name}
            </Link>
          </h3>
          <span className="text-xs bg-neutral-200 text-neutral-700 px-2 py-0.5 rounded font-mono">
            {role}
          </span>
        </div>
        <p className="text-sm text-neutral-600 leading-relaxed">{bio}</p>
        {AUTHOR_PROFILE.isPenName && (
          <p className="text-xs text-neutral-500 mt-1.5 font-mono">
            {AUTHOR_PROFILE.penNameDisclosure}
          </p>
        )}
        <Link
          href={AUTHOR_PROFILE.path}
          className="inline-block mt-2 text-xs font-semibold uppercase tracking-wider text-neutral-900 underline underline-offset-4"
        >
          View author page →
        </Link>
      </div>
    </div>
  );
}
