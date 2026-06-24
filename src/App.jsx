
import { Oval } from 'react-loader-spinner';
import { Component } from 'react';
import Modal from './Components/Modal';
import Button from './Components/Button';
import ImageGallery from './Components/ImageGallery';
import Searchbar from './Components/Searchbar';
import "./Components/styles.css"

const API_KEY = '54253404-642d08b4e9274d1de4d38485e';

export default class App extends Component {
  state = {
    searchQuery: '',
    images: [],
    page: 1,
    isLoading: false,
    showModal: false,
    largeImageURL: '',
    totalHits: 0,
  };

  componentDidUpdate(prevProps, prevState) {
    const prevQuery = prevState.searchQuery;
    const nextQuery = this.state.searchQuery;
    const prevPage = prevState.page;
    const nextPage = this.state.page;

    if (prevQuery !== nextQuery || prevPage !== nextPage) {
      this.fetchImages();
    }
  }

  fetchImages = async () => {
    const { searchQuery, page } = this.state;
    this.setState({ isLoading: true });

    try {
      const response = await fetch(
        `https://pixabay.com/api/?q=${searchQuery}&page=${page}&key=${API_KEY}&image_type=photo&orientation=horizontal&per_page=12`
      );
      const data = await response.json();

      if (data.hits.length === 0) {
        alert('Нічого не знайдено за цим запитом');
        return;
      }

      this.setState((prevState) => ({
        images: [...prevState.images, ...data.hits],
        totalHits: data.totalHits,
      }));
    } catch (error) {
      console.error('Помилка завантаження зображень:', error);
    } finally {
      this.setState({ isLoading: false });
    }
  };

  handleSearchSubmit = (newQuery) => {
    if (newQuery === this.state.searchQuery) return;
    
    this.setState({
      searchQuery: newQuery,
      images: [],
      page: 1,
      totalHits: 0,
    });
  };

  handleLoadMore = () => {
    this.setState((prevState) => ({
      page: prevState.page + 1,
    }));
  };

  openModal = (url) => {
    this.setState({
      largeImageURL: url,
      showModal: true,
    });
  };

  closeModal = () => {
    this.setState({
      showModal: false,
      largeImageURL: '',
    });
  };

  render() {
    const { images, isLoading, showModal, largeImageURL, totalHits } = this.state;

    return (
      <div className="app">
        <Searchbar onSubmit={this.handleSearchSubmit} />

        {images.length > 0 && (
          <ImageGallery images={images} onImageClick={this.openModal} />
        )}

        {isLoading && (
          <div className="loader-container">
            <Oval color="#00BFFF" height={80} width={80} />
          </div>
        )}

        {images.length > 0 && !isLoading && images.length < totalHits && (
          <Button onClick={this.handleLoadMore} />
        )}

        {showModal && (
          <Modal largeImageURL={largeImageURL} onClose={this.closeModal} />
        )}
      </div>
    );
  }
}
