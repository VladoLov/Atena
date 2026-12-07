import Link from "next/link";
import { cn } from "@/lib/utils";

export default function FlipCard({
  image,
  title,
  description,
  subtitle,
  href,
  icon: Icon,
  rotate = "y",
  tone = "crimson",
  className,
  ...props
}) {
  const rotationClass = {
    x: [
      "group-hover:[transform:rotateX(180deg)]",
      "[transform:rotateX(180deg)]",
    ],
    y: [
      "group-hover:[transform:rotateY(180deg)]",
      "[transform:rotateY(180deg)]",
    ],
  };

  const [hoverRotation, backRotation] = rotationClass[rotate];
  const isHelix = tone === "helix";

  return (
    <div
      className={cn("group h-64 max-w-full [perspective:1000px]", className)}
      {...props}
    >
      <div
        className={cn(
          "relative h-full rounded-[30px] border bg-cover bg-center ring-4 transition-all duration-500 [transform-style:preserve-3d]",
          isHelix
            ? "border-helix-100 bg-helix-50 bg-helix-network ring-helix-100/70 motion-reduce:transition-none"
            : "border-crimson-500 bg-hexagon ring-crimson-300 filter backdrop-brightness-120",
          isHelix &&
            (rotate === "x"
              ? "group-focus-within:[transform:rotateX(180deg)]"
              : "group-focus-within:[transform:rotateY(180deg)]"),
          hoverRotation,
        )}
      >
        <div className="absolute flex h-full w-full items-center justify-center [backface-visibility:hidden]">
          <div
            className={cn(
              "flex flex-col items-center justify-center overflow-hidden rounded-md p-2 text-3xl font-bold",
              isHelix ? "text-helix-950" : "text-foreground",
            )}
          >
            {Icon && (
              <Icon
                className={cn(
                  "mb-2 h-12 w-12",
                  isHelix ? "stroke-helix-700" : "stroke-crimson-500",
                )}
                strokeWidth={1.5}
                aria-hidden="true"
              />
            )}
            <div className="text-center">{title}</div>
          </div>
        </div>

        <div
          className={cn(
            "absolute h-full w-full overflow-hidden rounded-[30px] p-4 [backface-visibility:hidden]",
            isHelix ? "bg-white text-helix-950" : "bg-white/80 text-black",
            backRotation,
          )}
        >
          {href === "#" ? (
            <div className="flex min-h-full cursor-default flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-gray-400">{title}</h3>
                <p className="mt-1 border-t border-t-platinum-900 py-4 font-medium leading-normal text-gray-400 md:text-sm lg:text-base">
                  {description}
                </p>
              </div>
            </div>
          ) : (
            <Link
              href={href}
              className={cn(
                "flex min-h-full flex-col",
                isHelix
                  ? "justify-center rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-helix-700"
                  : "justify-between",
              )}
            >
              <div>
                <h3
                  className={cn(
                    "text-xl font-bold",
                    isHelix ? "text-helix-950" : "text-black",
                  )}
                >
                  {title}
                </h3>
                <p
                  className={cn(
                    "mt-1 border-t py-4 font-medium leading-normal md:text-sm lg:text-base",
                    isHelix
                      ? "border-helix-100 text-helix-950"
                      : "border-t-platinum-900 text-black-100",
                  )}
                >
                  {description}
                </p>
              </div>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
