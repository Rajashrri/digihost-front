import React from 'react'
import built1 from './../../assets/soulscience/built1.png'
import built2 from './../../assets/soulscience/built2.png'
import built3 from './../../assets/soulscience/built3.png'

const SoWeBuilt = () => {
  return (
    <div className='so-we-built'>
        <div className='so-we-built-container'>
            <div className='sec-heading'>
                <h2>So we built a system that does what most agencies avoid:</h2>
                <h2>We begin with truth, </h2>
                <h2>build with intelligence, </h2>
                <h2>and grow with intent.</h2>

            </div>
            <div className='sec-img'>
                <div className="row">
                    <div className="col-lg-4 col-md-12 col-sm-12">
                        <figure>
                            <img src={built1} alt="So We Built" />
                        </figure>
                    </div>
                    <div className="col-lg-4 col-md-12 col-sm-12">
                        <figure>
                            <img src={built2} alt="So We Built" />
                        </figure>
                    </div>
                    <div className="col-lg-4 col-md-12 col-sm-12">
                        <figure>
                            <img src={built3} alt="So We Built" />
                        </figure>
                    </div>
                </div>
            </div>

        </div>

    </div>
  )
}

export default SoWeBuilt