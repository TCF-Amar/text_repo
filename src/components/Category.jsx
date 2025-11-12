import React from 'react'
import { BiCamera, BiHeadphone } from 'react-icons/bi'
import { BsWatch } from 'react-icons/bs'
import { FaMobile, FaPhone } from 'react-icons/fa'
import { FaComputer } from 'react-icons/fa6'

function Category() {

    const category = [
        {
            id: 1,
            title: "Mobile",
            icon: <FaMobile  size={35}/>
        }, {
            id: 2,
            title: "Computer",
            icon: <FaComputer size={35} />
        },
        {
            id: 3,
            title: "Smart Watch",
            icon: <BsWatch size={35} />
        }, {
            id: 4,
            title: "Camera",
            icon: <BiCamera size={35} />
        }, {
            id: 5,
            title: "Headphone",
            icon: <BiHeadphone size={35} />
        }
    ]
    return (
        <div className='mx-20 mt-20 flex flex-col gap-5'>
            <div>
                <p className='border-l-8 border-red-500 px-2'>Category</p>
                <div>
                    <h3 className='text-2xl font-bold'>Browse by Category</h3>
                </div>
            </div>
            <div className='grid grid-cols-5 gap-4 items-center justify-center w-full'>
                {
                    category.map((cat, index) => (
                        <div className=' h-[250px] border gap-5 items-center justify-center flex flex-col' key={index}>
                            <div>
                                {cat.icon}
                            </div>
                            <div>
                                <p>{cat.title}</p>
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default Category