import React, { useEffect,useState } from 'react'
import Newsitem from './Newsitem';

const News = ({category}) => {
    //Create a state to store the news articles
    const[articles,setArticles] = useState([]);
    
    //UseEffect runs when the category changes
    useEffect(()=>{
        //Fetch API url
        fetch(`https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=96a559d84c254fedbf42a4c471e1571d`)
        .then(res => res.json())
        .then(data => {
            setArticles(data.articles || []);
        });
    },[category]);

  return (
    <div>
        <p>{category}News</p>
        <div style={{display:"grid",
            gridTemplateColumns:"repeat(3,1fr)",
            gap:"15px"
        }}>

        {/* Looping through articles */}
        {articles.map((News,index)=>(
            <Newsitem
                key={index}
                title={News.title}
                descriptin={News.description}
                image={News.urlToImage}
                url={News.url} />
            
        ))}

        </div>
       
    </div>
  )
}

export default News

