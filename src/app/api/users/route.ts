import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import User from "@/models/User";

// GET - Listar todos os usuários
export async function GET() {
  try {
    await connectDB();
    const users = await User.find({}).select("-__v").sort({ createdAt: -1 });

    return NextResponse.json({
      success: true,
      data: users,
      count: users.length,
    });
  } catch (error) {
    console.error("Erro ao buscar usuários:", error);
    return NextResponse.json(
      { success: false, error: "Erro interno do servidor" },
      { status: 500 }
    );
  }
}

// POST - Criar novo usuário
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, role } = body;

    // Validação básica
    if (!name || !email) {
      return NextResponse.json(
        { success: false, error: "Nome e email são obrigatórios" },
        { status: 400 }
      );
    }

    await connectDB();

    // Verificar se o email já existe
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json(
        { success: false, error: "Email já cadastrado" },
        { status: 400 }
      );
    }

    // Criar novo usuário
    const user = new User({
      name,
      email,
      role: role || "user",
    });

    await user.save();

    return NextResponse.json(
      {
        success: true,
        data: user,
        message: "Usuário criado com sucesso",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Erro ao criar usuário:", error);
    return NextResponse.json(
      { success: false, error: "Erro interno do servidor" },
      { status: 500 }
    );
  }
}
