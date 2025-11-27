import type { ApiModel } from "./types"
import { generateCrudEndpoints } from "./crud-generator"

export function generateRouteHandlerCode(model: ApiModel): string {
  const endpoints = generateCrudEndpoints(model)
  const plural = model.name.toLowerCase() + "s"

  return `import { createServerClient } from "@supabase/ssr"
import { cookies } from "next/headers"
import type { NextRequest } from "next/server"

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id?: string }> }
) {
  const { id } = await params
  const cookieStore = await cookies()

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options)
          )
        },
      },
    }
  )

  try {
    if (id) {
      const { data, error } = await supabase
        .from("${plural}")
        .select("*")
        .eq("id", id)
        .single()

      if (error) throw error
      return Response.json(data)
    } else {
      const { data, error } = await supabase
        .from("${plural}")
        .select("*")
        .limit(50)

      if (error) throw error
      return Response.json({ data, count: data?.length || 0 })
    }
  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  const body = await request.json()
  const cookieStore = await cookies()

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options)
          )
        },
      },
    }
  )

  try {
    const { data, error } = await supabase
      .from("${plural}")
      .insert([body])
      .select()

    if (error) throw error
    return Response.json(data[0], { status: 201 })
  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    )
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const body = await request.json()
  const cookieStore = await cookies()

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options)
          )
        },
      },
    }
  )

  try {
    const { data, error } = await supabase
      .from("${plural}")
      .update(body)
      .eq("id", id)
      .select()

    if (error) throw error
    return Response.json(data[0])
  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const cookieStore = await cookies()

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options)
          )
        },
      },
    }
  )

  try {
    const { error } = await supabase
      .from("${plural}")
      .delete()
      .eq("id", id)

    if (error) throw error
    return Response.json({ success: true })
  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    )
  }
}`
}

export function generateDatabaseMigrationSQL(model: ApiModel): string {
  const tableName = model.name.toLowerCase() + "s"
  const fields = model.fields
    .map((field) => {
      const typeMap: Record<string, string> = {
        string: "TEXT",
        number: "INTEGER",
        boolean: "BOOLEAN",
        date: "TIMESTAMP",
        email: "TEXT",
        url: "TEXT",
        json: "JSONB",
      }
      const sqlType = typeMap[field.type] || "TEXT"
      return `  ${field.name} ${sqlType}${field.required ? " NOT NULL" : ""}`
    })
    .join(",\n")

  return `CREATE TABLE IF NOT EXISTS public.${tableName} (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ${fields},
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE public.${tableName} ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow all access" ON public.${tableName}
  FOR ALL USING (true);`
}
