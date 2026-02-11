import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {HiFire} from 'react-icons/hi'
import {formatDistanceToNow} from 'date-fns'

import Header from '../Header'
import Sidebar from '../Sidebar'
import NxtWatchContext from '../../context/NxtWatchContext'

import {
  TrendingContainer,
  TrendingVideoList,
  TrendingTitleIconContainer,
  TrendingTitle,
  LoaderContainer,
  FailureView,
  FailureImage,
  FailureHeading,
  FailureDescription,
  RetryButton,
  TrendingVideoItem,
  NavLink,
  TrendingThumbnail,
  VideoDetailsSection,
  TrendingProfileImage,
  TrendingContentSection,
  TrendingVideoTitle,
  TrendingVideoDetails,
} from './styledComponents'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class Trending extends Component {
  state = {apiStatus: apiStatusConstants.initial, trendingVideos: []}

  componentDidMount() {
    this.getTrendingVideos()
  }

  getTrendingVideos = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const jwtToken = Cookies.get('jwt_token')
    const url = 'https://apis.ccbp.in/videos/trending'
    const options = {
      headers: {Authorization: `Bearer ${jwtToken}`},
      method: 'GET',
    }
    const response = await fetch(url, options)
    if (response.ok) {
      const data = await response.json()
      const updatedData = data.videos.map(each => ({
        id: each.id,
        title: each.title,
        thumbnailUrl: each.thumbnail_url,
        viewCount: each.view_count,
        publishedAt: each.published_at,
        channel: {
          name: each.channel.name,
          profileImageUrl: each.channel.profile_image_url,
        },
      }))
      this.setState({
        trendingVideos: updatedData,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  renderTrendingVideos = () => {
    const {trendingVideos} = this.state
    return (
      <NxtWatchContext.Consumer>
        {value => {
          const {isDarkTheme} = value
          return (
            <TrendingVideoList>
              {trendingVideos.map(each => (
                <TrendingVideoItem key={each.id}>
                  <NavLink to={`/videos/${each.id}`}>
                    <TrendingThumbnail
                      src={each.thumbnailUrl}
                      alt="video thumbnail"
                    />
                    <VideoDetailsSection>
                      <TrendingProfileImage
                        src={each.channel.profileImageUrl}
                        alt="channel logo"
                      />
                      <TrendingContentSection>
                        <TrendingVideoTitle isDarkTheme={isDarkTheme}>
                          {each.title}
                        </TrendingVideoTitle>
                        <TrendingVideoDetails>
                          {each.channel.name}
                        </TrendingVideoDetails>
                        <TrendingVideoDetails>
                          {each.viewCount} views •{' '}
                          {formatDistanceToNow(new Date(each.publishedAt))} ago
                        </TrendingVideoDetails>
                      </TrendingContentSection>
                    </VideoDetailsSection>
                  </NavLink>
                </TrendingVideoItem>
              ))}
            </TrendingVideoList>
          )
        }}
      </NxtWatchContext.Consumer>
    )
  }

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
            <RetryButton type="button" onClick={this.getTrendingVideos}>
              Retry
            </RetryButton>
          </FailureView>
        )
      }}
    </NxtWatchContext.Consumer>
  )

  renderAllViews = () => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderTrendingVideos()
      case apiStatusConstants.failure:
        return this.renderFailureView()
      case apiStatusConstants.inProgress:
        return (
          <LoaderContainer data-testid="loader">
            <Loader type="ThreeDots" color="#3b82f6" height="50" width="50" />
          </LoaderContainer>
        )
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
            <>
              <Header />
              <TrendingContainer
                data-testid="trending"
                isDarkTheme={isDarkTheme}
              >
                <Sidebar />
                <TrendingContentSection>
                  <TrendingTitleIconContainer isDarkTheme={isDarkTheme}>
                    <HiFire size={35} color="#ff0000" />
                    <TrendingTitle isDarkTheme={isDarkTheme}>
                      Trending
                    </TrendingTitle>
                  </TrendingTitleIconContainer>
                  {this.renderAllViews()}
                </TrendingContentSection>
              </TrendingContainer>
            </>
          )
        }}
      </NxtWatchContext.Consumer>
    )
  }
}

export default Trending
