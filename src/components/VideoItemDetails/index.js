import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import ReactPlayer from 'react-player'
import {AiOutlineLike, AiOutlineDislike} from 'react-icons/ai'
import {BiListPlus} from 'react-icons/bi'

import Header from '../Header'
import Sidebar from '../Sidebar'
import NxtWatchContext from '../../context/NxtWatchContext'
import {
  VideoDetailContainer,
  VideoPlayerContainer,
  LoaderContainer,
  VideoTitle,
  VideoStatsContainer,
  ButtonsContainer,
  CustomButton,
  Separator,
  ChannelContainer,
  ProfileImage,
  ChannelInfo,
  ChannelName,
  Subscribers,
  Description,
} from './styledComponents'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class VideoItemDetails extends Component {
  state = {
    videoData: {},
    apiStatus: apiStatusConstants.initial,
    isLiked: false,
    isDisliked: false,
  }

  componentDidMount() {
    this.getVideoData()
  }

  getVideoData = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const {match} = this.props
    const {id} = match.params
    const jwtToken = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/videos/${id}`
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    const response = await fetch(url, options)
    if (response.ok) {
      const data = await response.json()
      const updatedData = {
        id: data.video_details.id,
        title: data.video_details.title,
        videoUrl: data.video_details.video_url,
        thumbnailUrl: data.video_details.thumbnail_url,
        channel: {
          name: data.video_details.channel.name,
          profileImageUrl: data.video_details.channel.profile_image_url,
          subscriberCount: data.video_details.channel.subscriber_count,
        },
        viewCount: data.video_details.view_count,
        publishedAt: data.video_details.published_at,
        description: data.video_details.description,
      }
      this.setState({
        videoData: updatedData,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  toggleLike = () => {
    this.setState(prevState => ({
      isLiked: !prevState.isLiked,
      isDisliked: false,
    }))
  }

  toggleDislike = () => {
    this.setState(prevState => ({
      isDisliked: !prevState.isDisliked,
      isLiked: false,
    }))
  }

  renderVideoView = () => {
    const {videoData, isLiked, isDisliked} = this.state
    return (
      <NxtWatchContext.Consumer>
        {value => {
          const {addVideo, savedVideos, isDarkTheme} = value
          const isSaved = savedVideos.find(each => each.id === videoData.id)
          const activeColor = '#2563eb'
          const inactiveColor = '#64748b'

          return (
            <VideoPlayerContainer>
              <ReactPlayer
                url={videoData.videoUrl}
                controls
                width="100%"
                height="450px"
              />
              <VideoTitle isDarkTheme={isDarkTheme}>
                {videoData.title}
              </VideoTitle>
              <VideoStatsContainer>
                <p>
                  {videoData.viewCount} views • {videoData.publishedAt}
                </p>
                <ButtonsContainer>
                  <CustomButton
                    type="button"
                    color={isLiked ? activeColor : inactiveColor}
                    onClick={this.toggleLike}
                  >
                    <AiOutlineLike size={20} /> Like
                  </CustomButton>
                  <CustomButton
                    type="button"
                    color={isDisliked ? activeColor : inactiveColor}
                    onClick={this.toggleDislike}
                  >
                    <AiOutlineDislike size={20} /> Dislike
                  </CustomButton>
                  <CustomButton
                    type="button"
                    color={isSaved ? activeColor : inactiveColor}
                    onClick={() => addVideo(videoData)}
                  >
                    <BiListPlus size={20} /> {isSaved ? 'Saved' : 'Save'}
                  </CustomButton>
                </ButtonsContainer>
              </VideoStatsContainer>
              <Separator />
              <ChannelContainer>
                <ProfileImage
                  src={videoData.channel.profileImageUrl}
                  alt="channel logo"
                />
                <ChannelInfo>
                  <ChannelName isDarkTheme={isDarkTheme}>
                    {videoData.channel.name}
                  </ChannelName>
                  <Subscribers>
                    {videoData.channel.subscriberCount} subscribers
                  </Subscribers>
                  <Description isDarkTheme={isDarkTheme}>
                    {videoData.description}
                  </Description>
                </ChannelInfo>
              </ChannelContainer>
            </VideoPlayerContainer>
          )
        }}
      </NxtWatchContext.Consumer>
    )
  }

  renderResult = () => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderVideoView()
      case apiStatusConstants.failure:
        return <p>Failure View</p>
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
            <div data-testid="videoItemDetails">
              <Header />
              <div style={{display: 'flex'}}>
                <Sidebar />
                <VideoDetailContainer isDarkTheme={isDarkTheme}>
                  {this.renderResult()}
                </VideoDetailContainer>
              </div>
            </div>
          )
        }}
      </NxtWatchContext.Consumer>
    )
  }
}

export default VideoItemDetails
