import {HiFire} from 'react-icons/hi'
import {formatDistanceToNow} from 'date-fns'

import Header from '../Header'
import Sidebar from '../Sidebar'
import NxtWatchContext from '../../context/NxtWatchContext'

import {
  SavedVideosContainer,
  SavedVideoContent,
  SavedVideoList,
  SavedTitleIconContainer,
  SavedTitle,
  NoSavedVideosView,
  NoSavedVideosImage,
  NoSavedVideosHeading,
  NoSavedVideosDescription,
  SavedVideoItem,
  NavLink,
  SavedThumbnail,
  SavedVideoDetailsSection,
  SavedContentSection,
  SavedVideoTitle,
  SavedVideoDetails,
} from './styledComponents'

const SavedVideos = () => (
  <NxtWatchContext.Consumer>
    {value => {
      const {isDarkTheme, savedVideos} = value
      const showNoVideos = savedVideos.length === 0

      return (
        <>
          <Header />
          <SavedVideosContainer
            data-testid="savedVideos"
            isDarkTheme={isDarkTheme}
          >
            <Sidebar />
            <SavedVideoContent>
              {showNoVideos ? (
                <NoSavedVideosView>
                  <NoSavedVideosImage
                    src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-saved-videos-img.png"
                    alt="no saved videos"
                  />
                  <NoSavedVideosHeading isDarkTheme={isDarkTheme}>
                    No saved videos found
                  </NoSavedVideosHeading>
                  <NoSavedVideosDescription>
                    You can save your videos while watching them
                  </NoSavedVideosDescription>
                </NoSavedVideosView>
              ) : (
                <>
                  <SavedTitleIconContainer isDarkTheme={isDarkTheme}>
                    <HiFire size={35} color="#ff0000" />
                    <SavedTitle isDarkTheme={isDarkTheme}>
                      Saved Videos
                    </SavedTitle>
                  </SavedTitleIconContainer>
                  <SavedVideoList>
                    {savedVideos.map(each => (
                      <SavedVideoItem key={each.id}>
                        <NavLink to={`/videos/${each.id}`}>
                          <SavedThumbnail
                            src={each.thumbnailUrl}
                            alt="video thumbnail"
                          />
                          <SavedVideoDetailsSection>
                            <SavedContentSection>
                              <SavedVideoTitle isDarkTheme={isDarkTheme}>
                                {each.title}
                              </SavedVideoTitle>
                              <SavedVideoDetails>
                                {each.channel.name}
                              </SavedVideoDetails>
                              <SavedVideoDetails>
                                {each.viewCount} views •{' '}
                                {formatDistanceToNow(
                                  new Date(each.publishedAt),
                                )}{' '}
                                ago
                              </SavedVideoDetails>
                            </SavedContentSection>
                          </SavedVideoDetailsSection>
                        </NavLink>
                      </SavedVideoItem>
                    ))}
                  </SavedVideoList>
                </>
              )}
            </SavedVideoContent>
          </SavedVideosContainer>
        </>
      )
    }}
  </NxtWatchContext.Consumer>
)

export default SavedVideos
