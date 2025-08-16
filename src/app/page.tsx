'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useUsers, User } from "@/hooks/useUsers";

export default function Home() {
  const { users, loading, error, createUser } = useUsers();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'user'
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await createUser(formData);
    setFormData({ name: '', email: '', role: 'user' });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold tracking-tight">LP CRM</h1>
          <p className="text-xl text-muted-foreground">
            Projeto Next.js com Shadcn/ui e MongoDB configurado
          </p>
        </div>

        {/* Cards de demonstração */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Card de Botões */}
          <Card>
            <CardHeader>
              <CardTitle>Componentes de Botão</CardTitle>
              <CardDescription>
                Diferentes variações de botões disponíveis
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <Button variant="default">Padrão</Button>
                <Button variant="secondary">Secundário</Button>
                <Button variant="destructive">Destrutivo</Button>
                <Button variant="outline">Contorno</Button>
                <Button variant="ghost">Fantasma</Button>
                <Button variant="link">Link</Button>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button size="sm">Pequeno</Button>
                <Button size="default">Médio</Button>
                <Button size="lg">Grande</Button>
              </div>
            </CardContent>
          </Card>

          {/* Card de Formulário de Usuário */}
          <Card>
            <CardHeader>
              <CardTitle>Cadastrar Usuário</CardTitle>
              <CardDescription>
                Formulário conectado ao MongoDB
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Nome</Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Digite o nome completo"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="seu@email.com"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="role">Função</Label>
                  <select
                    id="role"
                    name="role"
                    value={formData.role}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-input bg-background rounded-md text-sm"
                  >
                    <option value="user">Usuário</option>
                    <option value="manager">Gerente</option>
                    <option value="admin">Administrador</option>
                  </select>
                </div>
                <Button type="submit" className="w-full">
                  Cadastrar Usuário
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Card de Lista de Usuários */}
        <Card>
          <CardHeader>
            <CardTitle>Usuários Cadastrados</CardTitle>
            <CardDescription>
              Lista de usuários do banco de dados MongoDB
            </CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="text-center py-8">
                <p className="text-muted-foreground">Carregando usuários...</p>
              </div>
            ) : error ? (
              <div className="text-center py-8">
                <p className="text-destructive">{error}</p>
              </div>
            ) : users.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-muted-foreground">Nenhum usuário cadastrado ainda</p>
              </div>
            ) : (
              <div className="space-y-4">
                {users.map((user: User) => (
                  <div
                    key={user._id}
                    className="flex items-center justify-between p-4 border rounded-lg"
                  >
                    <div>
                      <h4 className="font-semibold">{user.name}</h4>
                      <p className="text-sm text-muted-foreground">{user.email}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-1 text-xs rounded-full ${user.role === 'admin' ? 'bg-red-100 text-red-800' :
                          user.role === 'manager' ? 'bg-blue-100 text-blue-800' :
                            'bg-gray-100 text-gray-800'
                        }`}>
                        {user.role}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {new Date(user.createdAt).toLocaleDateString('pt-BR')}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Card de informações */}
        <Card>
          <CardHeader>
            <CardTitle>Funcionalidades Configuradas</CardTitle>
            <CardDescription>
              Este projeto inclui todas as configurações necessárias
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="space-y-2">
                <h4 className="font-semibold">Next.js 14</h4>
                <p className="text-sm text-muted-foreground">
                  App Router, TypeScript e otimizações
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold">Shadcn/ui</h4>
                <p className="text-sm text-muted-foreground">
                  Componentes acessíveis e customizáveis
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold">Tailwind CSS</h4>
                <p className="text-sm text-muted-foreground">
                  Framework CSS utilitário
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold">MongoDB</h4>
                <p className="text-sm text-muted-foreground">
                  Banco de dados NoSQL configurado
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center text-sm text-muted-foreground">
          <p>Projeto criado com Next.js, Shadcn/ui e MongoDB</p>
        </div>
      </div>
    </div>
  );
}
