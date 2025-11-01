import React from "react";
import type { Post } from "../App";

interface PostListProps {
    posts: Post[];
}

const PostList: React.FC<PostListProps> = ({ posts }) => {
    return (
        //rendu du composant
        <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-indigo-600 border-b pb-2">
                Articles Publies
            </h2>
            {posts.map(post => (
                <article key={post.id} className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
                    <h3 className="text-xl font-bold ">{post.title}</h3>
                    <p className="text-gray-600">{post.content}</p>
                </article>
            ))}
        </div>
    );
};
export default PostList;