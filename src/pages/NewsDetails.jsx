import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import RighAside from '../components/homelayout/RighAside'
import NewsDetailsCard from '../components/NewsDetailsCard'
import { useLoaderData, useParams } from 'react-router'

const NewsDetails = () => {
    const { id } = useParams()
    const newsData = useLoaderData()
    const [specificNews, setSpecificNews] = useState({})
    // console.log(newsData, id, specificNews)
    useEffect(() => {
        const foundNews = newsData.find(singleNews => singleNews.id == id)
        setSpecificNews(foundNews)
    }, [newsData, id])

    return (
        <div>
            <header className='py-3'>
                <Header></Header>
            </header>
            <main className="w-11/12 mx-auto grid grid-cols-12 mt-10 gap-10">
                <section className="col-span-9">
                    <h2 className="font-bold mb-5">News Details</h2>
                    <NewsDetailsCard news={specificNews} />
                </section>

                <aside className="col-span-3 sticky top-5 h-fit">
                    <RighAside />
                </aside>
            </main>
        </div>
    )
}

export default NewsDetails