export type Post = {
    id : string;
    title: string;
    created_at : string;
    upvotes: number;
    nr_of_comments: number;
    image : string | null;
    group:Group;
    user:User;
    description:string | null

}
export type Group  ={
    id : string;
    name : string,
    image:string;
}

export type Comment = {
    id: string;
    post_id:string;
    user_id : string,
    parent_id : string | null;
    commnet : string;
    created_at: string;
    upvotes: number;
    user:User;
    replice: Comment[]

}

export type User = {
    id:string;
    name:string;
    image:string | null
}
