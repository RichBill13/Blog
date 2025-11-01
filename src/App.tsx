import React, { useState } from "react";
import PostList from "./components/PostList";
import PostForm from "./components/PostForm";

//interface typescript
// un article blog a un titre, un contenu et un id
export interface Post {
  id: number;
  title: string;
  content: string;
}

/*  on cree des donnees initiales  qui seront utilisees pour
initialiser notre app avant que le user n'ajoute lui ensuite */

const initialPosts: Post[] = [
  {id: 1, title: "Ma premiere Aventure React", content: "..."},
  {id: 2, title: "L'importance de TypeScript", content: "..."},
];

//BlogApp c'est la fonction principale de notre application qui gere le rendu de notre application
const BlogApp: React.FC = () => {
  /*HOOK USESTATE
  useState est un hook qui permet de gerer l'etat dans un composant fonctionnel
  Il prend en argument la valeur initiale de l'etat et retourne un tableau avec deux elements:
  - la valeur actuelle de l'etat [posts]
  - une fonction pour mettre a jour cette valeur [setPosts]
  -(initialPosts) est la valeur de depart au chargement de l'app */
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const handleAddPost = (title: string, content: string) => {
    const newId = posts.length > 0 ? Math.max(...posts.map(p => p.id)) + 1 : 1;
    const newPost: Post = { id: newId, title, content };
    setPosts([newPost, ...posts]);
  }
  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold text-gray-800 mb-8 border-b pb-4">
        Mon Blog React avec TypeScript.
      </h1>
      <section className="mb-12 bg-gray-50 p-6 rounded-lg border">
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">Ajouter un nouvel article</h2>
        <PostForm onAddPost={handleAddPost} />
      </section>
      <section> 
        <PostList posts={posts} />
      </section>
    </div>
  );
};
export default BlogApp;