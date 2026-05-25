import '../Styles/MainContentComponentStyles.css'


export default function MainContentComponent(){



    return (
        <main className="content-wrapper" style={{height:'calc(100vh * 4)'}} id="main-wrapper">
        <img className="corn-snake-intro-img" src="/img/corn-snake-intro-t-b.png"/>
        <div className="initial-content">
            <div className="initial-content-area">

                <div className="initial-content-text-area">
                <span className="bright-title source-code-pro-bold">AWESSSSSSSSOME</span>
                <span className="title source-code-pro">Website for snakelovers</span>
                </div>

                <div className="title-content source-code-pro">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Obcaecati repellendus non atque porro quibusdam architecto perspiciatis corporis ducimus, modi dicta molestiae omnis fugiat perferendis sunt voluptatibus, laboriosam aut suscipit autem.
                Ad voluptatum earum quae sequi laborum iusto possimus</div>
                <div className="initial-buttons source-code-pro">
                    <button className="custom-button"><a href="#stack-content">stack</a></button>
                    <button className="custom-button"><a href="#browse-snakes-content">Browse snakes</a></button>
                    <button className="custom-button"><a href="#about-topik-content">About topik</a></button>
                </div>


                </div>
            
        </div>

        
        <div className="content-container" id="stack-content">
            <img className="white-snake-img" src="/img/white-snake-t.png"/>
            <div className="initial-content" style={{justifyContent:'space-between'}}>

                <div className="stack-label source-code-pro-bold">
                    <span>STACK</span>
                </div>

                <div className="stack-content-area source-code-pro">

                    <div className="stack-text-container">
                        <span className="source-code-pro-bold">Backend</span>
                        <ul>
                            <li>ASP.Net Core</li>
                            <li>Node js</li>
                            <li>Kafka</li>
                            <li>MinIO</li>
                        </ul>
                    </div>

                    <div className="stack-text-container">
                        <span className="source-code-pro-bold">Frontend</span>
                        <ul>
                            <li>React</li>
                            <li>HTML</li>
                            <li>CSS</li>
                        </ul>
                    </div>

                    <div className="stack-text-container">
                        <span className="source-code-pro-bold">Database</span>
                        <ul>
                            <li>PostgreSQL</li>
                            <li>Dapper</li>
                        </ul>
                    </div>

                </div>
            </div>
        </div>
        

        <div className="initial-content" id="about-topik-content">
            <img src="/img/yellowSnake.png" className="yellow-snake-img"/>
            <div className="about-topik-text source-code-pro">
                <h1 className="source-code-pro-bold">About topik</h1>
                <span>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Culpa nam totam repudiandae necessitatibus itaque provident consequatur tempore? Iusto vero quasi, explicabo dolor dolores sapiente, ex tempora exercitationem aperiam tenetur at!
                Fugit numquam voluptatibus, tempora porro cum assumenda eveniet in provident temporibus autem voluptate mollitia pariatur dolor molestias consequuntur hic ducimus, rem velit inventore repellat. Modi distinctio qui laboriosam fugit autem!
                Itaque voluptates sapiente voluptatum quo nostrum, quod aliquid obcaecati laboriosam quaerat quia, non iusto odit. Hic cupiditate placeat aperiam quaerat odit unde animi ea laborum, accusantium enim, odio exercitationem dolorem.</span>
            </div>
        </div>

        <div className="initial-content" id="browse-snakes-content">
            <div className="snake-card-container">
                <button id="left-card-btn">A</button>
                <script src="/js/slider-anim.js" defer></script>
                <button id="right-card-btn">A</button>
                
            </div>
        </div>

    </main>
    );
}