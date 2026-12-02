
import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";


export async function GET() {
  try {
    const { data, error } = await supabase
      .from("showings")
      .select("*")
      .order("showing_date", { ascending: true })
      .order("showing_time", { ascending: true });

    if (error) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      showings: data,
    });
  } catch {
    return NextResponse.json(
      {
        success: false,
        error: "Unable to retrieve showings.",
      },
      { status: 500 }
    );
  }
}


export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      address,
      city,
      showing_date,
      showing_time,
      agent_name,
    } = body;

    if (
      !address ||
      !city ||
      !showing_date ||
      !showing_time ||
      !agent_name
    ) {
      return NextResponse.json(
        { success: false, error: "All fields are required." },
        { status: 400 }
      );
    }

    const { data, error } = await supabase
      .from("showings")
      .insert([
        {
          address,
          city,
          showing_date,
          showing_time,
          agent_name,
        },
      ])
      .select()
      .single();

    if (error) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Showing saved successfully!",
      showing: data,
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid request." },
      { status: 400 }
    );
  }
}
