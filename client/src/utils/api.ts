import { BlogPost, ChangeLog } from "./types"

export const getBlogPosts = async (): Promise<Array<BlogPost> | void> => {
    const data = await fetch("/api/getAllPosts")

    if(!data.ok) {
        throw new Error("Failed to retrieve blog posts.")
        
    } else {
        const posts: Array<BlogPost> = await data.json()
        return posts
    }
}

export const getChangeLogs = async (): Promise<Array<ChangeLog> | void> => {
    const data = await fetch("/api/getAllChangeLogs")

    if(!data.ok) {
        throw new Error("Failed to retrieve changelog.")
        
    } else {
        const posts: Array<ChangeLog> = await data.json()
        return posts
    }
}

export const addBlogPost = async (post: BlogPost): Promise<void> => {
    const data = await fetch("/api/addPost", {
        method: "POST",
        body: JSON.stringify(post)
    })

    if(!data.ok) {
        throw new Error("Failed to send blog post.")
    }
}
