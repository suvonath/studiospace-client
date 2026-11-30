import Link from "next/link";
import { MapPin, Star, Users } from "lucide-react";
import { Studio } from "@/types/studio";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function StudioCard({ studio }: { studio: Studio }) {
  return (
    <Card className="group flex h-full flex-col overflow-hidden border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      {/* Uniform 16:10 Image Container */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
        <img
          src={studio.imageUrl}
          alt={studio.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <Badge className="absolute left-3 top-3 bg-primary/90 text-primary-foreground backdrop-blur-sm">
          {studio.category}
        </Badge>
        <div className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-background/90 px-2.5 py-1 text-xs font-semibold text-foreground backdrop-blur-sm">
          <Star size={13} className="fill-[#C87545] text-[#C87545]" />
          <span>{studio.rating ? studio.rating.toFixed(1) : "5.0"}</span>
        </div>
      </div>

      {/* Equal-Height Content Body */}
      <CardContent className="flex flex-1 flex-col justify-between p-5">
        <div>
          <h3 className="line-clamp-1 font-heading text-lg font-bold tracking-tight text-foreground">
            {studio.title}
          </h3>
          <div className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
            <MapPin size={15} className="shrink-0 text-[#C87545]" />
            <span className="line-clamp-1">{studio.location}</span>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-sm">
          <div>
            <span className="font-heading text-lg font-bold text-foreground">
              ${studio.hourlyRate}
            </span>
            <span className="text-muted-foreground"> / hr</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Users size={14} />
            <span>Up to {studio.maxCapacity || 8}</span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-5 pt-0">
        <Button
          asChild
          className="w-full bg-primary text-primary-foreground hover:bg-[#C87545] hover:text-white"
        >
          <Link href={`/studios/${studio._id}`}>View Details</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}

export function StudioCardSkeleton() {
  return (
    <Card className="flex h-full flex-col overflow-hidden border-border bg-card">
      <Skeleton className="aspect-[16/10] w-full rounded-none" />
      <CardContent className="flex-1 space-y-3 p-5">
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
        <div className="flex justify-between pt-4">
          <Skeleton className="h-6 w-20" />
          <Skeleton className="h-4 w-16" />
        </div>
      </CardContent>
      <CardFooter className="p-5 pt-0">
        <Skeleton className="h-10 w-full rounded-md" />
      </CardFooter>
    </Card>
  );
}