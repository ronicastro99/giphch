import { NextResponse } from 'next/server';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('query');

  // Esta linea sirve para que en el caso de que el usuario no ha escrito nada, cortamos aquí
  if (!query) return NextResponse.json({ error: 'Falta la query' }, { status: 400 });

  // Llamamos a Giphy usando la clave que tenemos alacenada en el .env.local
  const res = await fetch(`https://api.giphy.com/v1/gifs/search?api_key=${process.env.GIPHY_API_KEY}&q=${query}&limit=1`);
  const data = await res.json();

  return NextResponse.json(data);
}