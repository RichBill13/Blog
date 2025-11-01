import React from "react";
import { useState } from "react";


export interface PostFormProps {
    onAddPost: (title: string, content: string) => void;
}

const PostForm: React.FC<PostFormProps> = ({ onAddPost }) => {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        if (!title.trim() || !content.trim()){
            alert("veuillez remplir le titre et le contenu");
            return;
        }
        onAddPost(title, content);
        setTitle("");
        setContent("");
    };

    return (
        <form onSubmit={handleSubmit} className="max-w-2xl mx-auto mt-8 p-6 bg-gradient-to-br from-blue-50 to-white rounded-xl shadow-lg space-y-6">
            <h2 className="text-3xl font-bold text-blue-800 mb-8 text-center">Créer un Article</h2>
            <div className="space-y-2">
                <label htmlFor="title" className="block text-sm font-semibold text-blue-700">
                    Titre
                </label>
                <input
                    type="text"
                    id="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)} 
                    className="mt-1 block w-full border-2 border-blue-200 rounded-lg shadow-sm p-3
                             focus:ring-2 focus:ring-blue-500 focus:border-blue-500 
                             transition duration-200 ease-in-out
                             placeholder-blue-300"
                    placeholder="Entrez un titre captivant..."
                />
            </div>  
            <div className="space-y-2">
                <label htmlFor="content" className="block text-sm font-semibold text-blue-700">
                    Contenu 
                </label>
                <textarea
                    id="content"
                    rows={6}
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className="mt-1 block w-full border-2 border-blue-200 rounded-lg shadow-sm p-3
                             focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                             transition duration-200 ease-in-out
                             placeholder-blue-300"
                    placeholder="Rédigez votre article ici..."
                />      
            </div>
            <button
                type="submit"   
                className="w-full py-3 px-6 mt-4
                         bg-gradient-to-r from-blue-600 to-blue-700
                         text-white text-lg font-semibold 
                         rounded-lg shadow-md
                         transform transition duration-200 ease-in-out
                         hover:from-blue-700 hover:to-blue-800
                         hover:shadow-lg hover:-translate-y-0.5
                         focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
                    Publier l'article
            </button>
        </form>
    );
};

export default PostForm;