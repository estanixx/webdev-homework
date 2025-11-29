import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
      <Link href={'/ej1'}>
        <Button variant={'link'} className="cursor-pointer">
          Ejercicio 1
        </Button>
      </Link>
      <Link href={'/ej2'}>
        <Button variant={'link'} className="cursor-pointer">
          Ejercicio 2
        </Button>
      </Link>
      <Link href={'/ej3'}>
        <Button variant={'link'} className="cursor-pointer">
          Ejercicio 3
        </Button>
      </Link>
    </div>
  );
}
