import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {AiOutlineClose, AiOutlineSearch} from 'react-icons/ai'
import {formatDistanceToNow} from 'date-fns'

import Header from '../Header'
import Sidebar from '../Sidebar'
import NxtWatchContext from '../../context/NxtWatchContext'

import {
  HomeContainer,
  HomeContent,
  BannerContainer,
  BannerLeftPart,
  BannerRightPart,
  BannerImage,
  BannerButton,
  BannerText,
  BannerCloseButton,
  SearchContainer,
  SearchInput,
  SearchIconContainer,
  LoaderContainer,
  FailureView,
  FailureImage,
  FailureHeading,
  FailureDescription,
  RetryButton,
  VideosList,
  VideoItem,
  NavLink,
  ThumbnailImage,
  VideoDetailsContainer,
  ProfileImage,
  ContentSection,
  Title,
  ChannelName,
  ViewsAndDate,
  NoVideosView,
  NoVideosImage,
  NoVideosHeading,
  NoVideosDescription,
} from './styledComponents'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class Home extends Component {
  state = {
    apiStatus: apiStatusConstants.initial,
    videosList: [],
    searchInput: '',
    showBanner: true,
  }

  componentDidMount() {
    this.getVideos()
  }

  getVideos = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const {searchInput} = this.state
    const jwtToken = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/videos/all?search=${searchInput}`
    const options = {
      headers: {Authorization: `Bearer ${jwtToken}`},
      method: 'GET',
    }
    const response = await fetch(url, options)
    if (response.ok) {
      const data = await response.json()
      const updatedData = data.videos.map(eachVideo => ({
        id: eachVideo.id,
        title: eachVideo.title,
        thumbnailUrl: eachVideo.thumbnail_url,
        viewCount: eachVideo.view_count,
        publishedAt: eachVideo.published_at,
        channel: {
          name: eachVideo.channel.name,
          profileImageUrl: eachVideo.channel.profile_image_url,
        },
      }))
      this.setState({
        videosList: updatedData,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  renderBanner = () => (
    <BannerContainer data-testid="banner">
      <BannerLeftPart>
        <BannerImage
          src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
          alt="nxt watch logo"
        />
        <BannerText>Buy Nxt Watch Premium prepaid plans with UPI</BannerText>
        <BannerButton type="button">GET IT NOW</BannerButton>
      </BannerLeftPart>
      <BannerRightPart>
        <BannerCloseButton
          type="button"
          data-testid="close"
          onClick={() => this.setState({showBanner: false})}
        >
          <AiOutlineClose size={20} />
        </BannerCloseButton>
      </BannerRightPart>
    </BannerContainer>
  )

  renderLoadingView = () => (
    <LoaderContainer data-testid="loader">
      <Loader type="ThreeDots" color="#3b82f6" height="50" width="50" />
    </LoaderContainer>
  )

  renderFailureView = () => (
    <NxtWatchContext.Consumer>
      {value => {
        const {isDarkTheme} = value
        const failureImgUrl = isDarkTheme
          ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-dark-theme-img.png'
          : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png'
        return (
          <FailureView>
            <FailureImage src={failureImgUrl} alt="failure view" />
            <FailureHeading isDarkTheme={isDarkTheme}>
              Oops! Something Went Wrong
            </FailureHeading>
            <FailureDescription>
              We are having some trouble to complete your request. Please try
              again.
            </FailureDescription>
            <RetryButton type="button" onClick={this.getVideos}>
              Retry
            </RetryButton>
          </FailureView>
        )
      }}
    </NxtWatchContext.Consumer>
  )

  renderVideosView = () => {
    const {videosList} = this.state
    if (videosList.length === 0) {
      return (
        <NoVideosView>
          <NoVideosImage
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-search-results-img.png"
            alt="no videos"
          />
          <NoVideosHeading>No Search results found</NoVideosHeading>
          <NoVideosDescription>
            Try different key words or remove search filter
          </NoVideosDescription>
          <RetryButton type="button" onClick={this.getVideos}>
            Retry
          </RetryButton>
        </NoVideosView>
      )
    }
    return (
      <NxtWatchContext.Consumer>
        {value => {
          const {isDarkTheme} = value
          return (
            <VideosList>
              {videosList.map(each => (
                <VideoItem key={each.id}>
                  <NavLink to={`/videos/${each.id}`}>
                    <ThumbnailImage
                      src={each.thumbnailUrl}
                      alt="video thumbnail"
                    />
                    <VideoDetailsContainer>
                      <ProfileImage
                        src={each.channel.profileImageUrl}
                        alt="channel logo"
                      />
                      <ContentSection>
                        <Title isDarkTheme={isDarkTheme}>{each.title}</Title>
                        <ChannelName>{each.channel.name}</ChannelName>
                        <ViewsAndDate>
                          {each.viewCount} views •{' '}
                          {formatDistanceToNow(new Date(each.publishedAt))} ago
                        </ViewsAndDate>
                      </ContentSection>
                    </VideoDetailsContainer>
                  </NavLink>
                </VideoItem>
              ))}
            </VideosList>
          )
        }}
      </NxtWatchContext.Consumer>
    )
  }

  renderAllViews = () => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderVideosView()
      case apiStatusConstants.failure:
        return this.renderFailureView()
      case apiStatusConstants.inProgress:
        return this.renderLoadingView()
      default:
        return null
    }
  }

  render() {
    const {showBanner, searchInput} = this.state
    return (
      <NxtWatchContext.Consumer>
        {value => {
          const {isDarkTheme} = value
          return (
            <>
              <Header />
              <HomeContainer data-testid="home" isDarkTheme={isDarkTheme}>
                <Sidebar />
                <HomeContent>
                  {showBanner && this.renderBanner()}
                  <SearchContainer>
                    <SearchInput
                      type="search"
                      placeholder="Search"
                      value={searchInput}
                      onChange={e =>
                        this.setState({searchInput: e.target.value})
                      }
                      onKeyDown={e => e.key === 'Enter' && this.getVideos()}
                      isDarkTheme={isDarkTheme}
                    />
                    <SearchIconContainer
                      type="button"
                      data-testid="searchButton"
                      onClick={this.getVideos}
                      isDarkTheme={isDarkTheme}
                    >
                      <AiOutlineSearch size={20} />
                    </SearchIconContainer>
                  </SearchContainer>
                  {this.renderAllViews()}
                </HomeContent>
              </HomeContainer>
            </>
          )
        }}
      </NxtWatchContext.Consumer>
    )
  }
}

export default Home
