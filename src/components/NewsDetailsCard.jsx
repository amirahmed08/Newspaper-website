import React from 'react'
import { Link } from 'react-router';
import { VscArrowRight } from "react-icons/vsc";


const NewsDetailsCard = ({ news }) => {
  // console.log(news)
  const { id, title, author, thumbnail_url, details, rating, total_view } = news;
  return (
    <div className='space-y-5'>
      <img src={thumbnail_url} alt={title} className="w-full h-[350px] object-cover rounded-md" />
      <h2 className='text-2xl font-bold'>{title}</h2>
      <p className='text-gray-700'>{details}</p>
      <Link className='btn btn-secondary items-center gap-2' to={`/category/${news.category_id}`}>Back to Category <VscArrowRight className='text-xl' /></Link>
    </div>
  )
}

export default NewsDetailsCard