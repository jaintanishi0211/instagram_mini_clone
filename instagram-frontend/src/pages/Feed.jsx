import { useEffect, useState } from 'react';
import API from '../api';


export default function Feed() {
const [posts, setPosts] = useState([]);


useEffect(() => {
API.get('/posts/feed').then(res => setPosts(res.data));
}, []);


return (
<div>
<h2>Feed</h2>
{posts.map(p => (
<div key={p._id}>
<img src={p.image} width="200" />
<p>{p.caption}</p>
</div>
))}
</div>
);
}