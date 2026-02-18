function Home() {
    return (
        <div>
            <div id="carouselExample" class="carousel slide">
                <div class="carousel-inner">
                    <div class="carousel-item active">
                        <img src="https://avatars.mds.yandex.net/i?id=5aae5650014591c3911c81075db7d36c81645f5f-4079997-images-thumbs&n=13" class="d-block w-100" height={200} alt="..."/>
                    </div>
                    <div class="carousel-item">
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxGensHuskX_C5NONAW1sT9BEe1JONog2PXQ&s" class="d-block w-100" height={200} alt="..."/>
                    </div>
                    <div class="carousel-item">
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQz1n7PHm3K88sKfNp8lz-iizF6vaRVJaL7YQ&s" class="d-block w-100"
                        height={200} alt="..."/>
                    </div>
                </div>
                <button class="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
                    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                    <span class="visually-hidden">Previous</span>
                </button>
                <button class="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
                    <span class="carousel-control-next-icon" aria-hidden="true"></span>
                    <span class="visually-hidden">Next</span>
                </button>
            </div>
        </div>
    );
}

export default Home;