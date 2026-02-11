import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {SiSteam} from 'react-icons/si'

import Header from '../Header'
import Sidebar from '../Sidebar'
import NxtWatchContext from '../../context/NxtWatchContext'
import {
  GamingContainer,
  GamingVideoList,
  GamingTitleIconContainer,
  GamingTitle,
  LoaderContainer,
  FailureView,
  RetryButton,
  GamingVideoItem,
  GamingThumbnail,
  GamingContentSection,
  GamingVideoTitle,
  GamingViewsCount,
  NavLink,
} from './styledComponents'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class Gaming extends Component {
  state = {
    gamingVideos: [],
    apiStatus: apiStatusConstants.initial,
  }

  componentDidMount() {
    this.getGamingVideos()
  }

  getGamingVideos = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const jwtToken = Cookies.get('jwt_token')
    const url = 'https://apis.ccbp.in/videos/gaming'
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    const response = await fetch(url, options)
    if (response.ok) {
      const fetchedData = await response.json()
      const updatedData = fetchedData.videos.map(eachVideo => ({
        id: eachVideo.id,
        title: eachVideo.title,
        thumbnailUrl: eachVideo.thumbnail_url,
        viewCount: eachVideo.view_count,
      }))
      this.setState({
        gamingVideos: updatedData,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  renderLoadingView = () => (
    <LoaderContainer data-testid="loader">
      <Loader type="ThreeDots" color="#3b82f6" height="50" width="50" />
    </LoaderContainer>
  )

  renderFailureView = () => (
    <NxtWatchContext.Consumer>
      {value => {
        const {isDarkTheme} = value
        const failureImageUrl = isDarkTheme
          ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-dark-theme-img.png'
          : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png'

        return (
          <FailureView>
            <img src={failureImageUrl} alt="failure view" />
            <h1>Oops! Something Went Wrong</h1>
            <p>
              We are having some trouble to complete your request. Please try
              again.
            </p>
            <RetryButton type="button" onClick={this.getGamingVideos}>
              Retry
            </RetryButton>
          </FailureView>
        )
      }}
    </NxtWatchContext.Consumer>
  )

  renderVideosView = () => {
    const {gamingVideos} = this.state
    return (
      <NxtWatchContext.Consumer>
        {value => {
          const {isDarkTheme} = value
          return (
            <>
              <GamingTitleIconContainer isDarkTheme={isDarkTheme}>
                <SiSteam size={35} color="#ff0000" />
                <GamingTitle isDarkTheme={isDarkTheme}>Gaming</GamingTitle>
              </GamingTitleIconContainer>
              <GamingVideoList>
                {gamingVideos.map(eachVideo => (
                  <NavLink key={eachVideo.id} to={`/videos/${eachVideo.id}`}>
                    <GamingVideoItem>
                      <GamingThumbnail
                        src={eachVideo.thumbnailUrl}
                        alt="video thumbnail"
                      />
                      <GamingContentSection>
                        <GamingVideoTitle isDarkTheme={isDarkTheme}>
                          {eachVideo.title}
                        </GamingVideoTitle>
                        <GamingViewsCount isDarkTheme={isDarkTheme}>
                          {eachVideo.viewCount} Watching Worldwide
                        </GamingViewsCount>
                      </GamingContentSection>
                    </GamingVideoItem>
                  </NavLink>
                ))}
              </GamingVideoList>
            </>
          )
        }}
      </NxtWatchContext.Consumer>
    )
  }

  renderAllGamingVideos = () => {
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
    return (
      <NxtWatchContext.Consumer>
        {value => {
          const {isDarkTheme} = value
          return (
            <div data-testid="gaming">
              <Header />
              <div style={{display: 'flex'}}>
                <Sidebar />
                <GamingContainer isDarkTheme={isDarkTheme}>
                  {this.renderAllGamingVideos()}
                </GamingContainer>
              </div>
            </div>
          )
        }}
      </NxtWatchContext.Consumer>
    )
  }
}

export default Gaming
