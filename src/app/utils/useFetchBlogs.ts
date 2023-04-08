const useFetchBlogs = async () => {
    const res = await fetch("http://rubyinteriors.co.ke/wp-json/wp/v2/posts?_fields=id,date,slug,title,content,excerpt,status");
    const blogs = await res.json();

    return blogs;
}

export default useFetchBlogs;