import Header from './Header';
import './portfolio.css';

export default function Portfolio() {
    return (
        <>
            <Header />

            <div className='main-container'>

                <div className='left-text'>
                    <h1 className='heading'>My Portfolio</h1>
                    <p className='subheading'>
                        bhjsajd dhbsm dhjdbsa dnmasbdkja dasdkahsd asbdkhasd asdbkahsd asdmsahdkas dnmsadksajdn sad,sandjsa.
                    </p>
                </div>

                <div className='gallery'>
                    <div className='box main-row-2' >
                        <img
                            src='https://plus.unsplash.com/premium_photo-1673240367413-10883621ce80?auto=format&fit=crop&q=60&w=600'
                            alt='Mountain'
                        />
                        <div className='overlay'>Mountain View</div>
                    </div>

                    <div className='box main-2'>
                        <img
                            src='https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=60&w=600'
                            alt='Beach'
                        />
                        <div className='overlay'>Beach View</div>
                    </div>

                    <div className='box'>
                        <img
                            src='https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=60&w=600'
                            alt='Ocean'
                        />
                        <div className='overlay'>Ocean Side</div>
                    </div>



                    <div className='box main-row-2'>
                        <img
                            src='https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=60&w=600'
                            alt='Ocean'
                        />
                        <div className='overlay'>Ocean Side</div>
                    </div>

                    <div className='box main-2'>
                        <img
                            src='https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=60&w=600'
                            alt='Ocean'
                        />
                        <div className='overlay'>Ocean Side</div>
                    </div>
                    <div className='box'>
                        <img
                            src='https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=60&w=600'
                            alt='Ocean'
                        />
                        <div className='overlay'>Ocean Side</div>
                    </div>


                    <div className='box main-2'>
                        <img
                            src='https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=60&w=600'
                            alt='Ocean'
                        />
                        <div className='overlay'>Ocean bbb Side</div>
                    </div>
                </div>
            </div>
        </>
    );
}
