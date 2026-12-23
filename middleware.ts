import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  PRIJAVA_COOKIE,
  PRIJAVA_FALLBACK_PUTANJA,
  POTVRDA_PARAM,
} from "@/lib/prijava";

// Cuva /hvala: stranica se prikazuje samo onome ko dolazi sa stvarno poslate
// prijave (kolacic postavlja API ruta). Provera je na serveru, pa direktan pristup
// nikad ne ucita stranicu, a time se ni lead event ne okine.
export function middleware(request: NextRequest) {
  if (!request.cookies.has(PRIJAVA_COOKIE)) {
    // Parametar ide uvek: menja URL da bi se stranica osvezila i kad redirekcija
    // vraca na istu rutu. Potvrdu prikazuje tek uz trag koji forma ostavi pri
    // uspehu, pa ukucan URL ne dobija nista.
    const cilj = new URL(PRIJAVA_FALLBACK_PUTANJA, request.url);
    cilj.searchParams.set(POTVRDA_PARAM, "1");
    return NextResponse.redirect(cilj);
  }

  // Propusnica je jednokratna: brisemo je odmah, da osvezavanje ili back dugme ne
  // okinu lead event drugi put.
  const response = NextResponse.next();
  response.cookies.delete(PRIJAVA_COOKIE);
  return response;
}

// Next za matcher normalizuje putanju bez zavrsne kose crte (i uz trailingSlash:
// true), pa se gadja "/hvala". Forma ide pravo na /hvala/ (kanonski URL, bez skoka).
export const config = { matcher: ["/hvala"] };
