import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { fetchAllProducts } from '../redux/ProductSlice'
import { all } from 'axios'
import { faBackward, faForward } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

function Home() {
    const dispatch = useDispatch()
    const { allProducts, loading, error } = useSelector((state) => state.ProductReducer)
    const productsPerPage = 8
    const totalPages = Math.ceil(allProducts.length / productsPerPage)
    const [currentPage, setCurrentPage] = useState(1)
    const currentLastProductIndex = currentPage * productsPerPage
    const currentFirstProductIndex = currentLastProductIndex - productsPerPage

    const visibleProducts = allProducts?.slice(currentFirstProductIndex, currentLastProductIndex)

    useEffect(() => {
        dispatch(fetchAllProducts())
    }, [dispatch])

    const handleNextPage = () => {
        currentPage < totalPages && setCurrentPage(currentPage + 1)
    }
    const handlePrevPage = () => {
        currentPage > 1 && setCurrentPage(currentPage - 1)
    }
    return (
        <>
            <Header insideHome={true} />
            <div className='pt-36'>
                {loading ? <p className='text-center'>Loading products...</p> :
                    <div className="grid grid-cols-4 gap-4 px-8">
                        {allProducts && allProducts.length > 0 ? (
                            visibleProducts.map((x) => (
                                <div key={x.id} className='rounded p-4 shadow hover:shadow-lg transition'>
                                    {/* Image */}
                                    <img
                                        className='w-full h-48 object-contain rounded p-2'
                                        src={x.thumbnail}
                                        alt={x.title}
                                    />

                                    {/* Title */}
                                    <h3 className='text-center font-bold text-lg mt-3'>{x.title}</h3>

                                    {/* View More Button */}
                                    <div className='flex justify-center'>
                                        <Link to={`/${x.id}/view-product`} className='bg-amber-800 px-3 py-1 rounded text-white text-center mt-3 w-[150px]' >
                                            View More
                                        </Link>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p className='col-span-4 text-center text-gray-500'>No products found.</p>
                        )}

                    </div>


                }
                <div className="text-center text-2xl font-bold my-10">
                    <button onClick={handlePrevPage}><FontAwesomeIcon icon={faBackward} /></button>
                    <span>{currentPage} of {totalPages}</span>
                    <button onClick={handleNextPage}><FontAwesomeIcon icon={faForward} /></button>
                </div>
            </div>
        </>
    )
}

export default Home
