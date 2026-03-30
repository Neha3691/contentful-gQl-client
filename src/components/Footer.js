import React from "react";
import { gql } from "@apollo/client";
import { useQuery } from "@apollo/client/react";

const GET_CONTACT_US_FLYOUT = gql`
  query {
    contactUsFlyout {
      contentEntryKey
      chatOptionsHeading
      chatOptionsSubText
      chatOptionsOpenTimesAdvanced {
        dayRange
        timeRange
      }
      phoneOptionsHeading
      phoneOptionsSubText
      phoneNumber
      phoneOptionsOpenTimesAdvanced {
        dayRange
        timeRange
      }
      infoSectionHeading
      infoSectionLinks {
        text
        externalUrl
        inverse
      }
    }
  }
`;

function Footer() {
  const { loading, error, data } = useQuery(GET_CONTACT_US_FLYOUT);

  console.log('error-----', error)
  if (loading) return <p>Loading contact information...</p>;
  if (error) return <p>Error fetching data</p>;

  const flyout = data?.contactUsFlyout;
  console.log('flyout-----', flyout, data)

  if (!flyout) return <p>No contact information available</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Contact Us</h2>

      {/* Chat Options Section */}
      {/* {flyout.chatOptionsHeading && (
        <div style={{ marginBottom: "30px" }}>
          <h3>{flyout.chatOptionsHeading}</h3>
          {flyout.chatOptionsSubText && <p>{flyout.chatOptionsSubText}</p>}
          {flyout.chatOptionsOpenTimesAdvanced && flyout.chatOptionsOpenTimesAdvanced.length > 0 && (
            <div>
              <h4>Open Times:</h4>
              <ul>
                {flyout.chatOptionsOpenTimesAdvanced.map((time, index) => (
                  <li key={index}>
                    {time.dayRange}: {time.timeRange}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )} */}

      {/* Phone Options Section */}
      {/* {flyout.phoneOptionsHeading && (
        <div style={{ marginBottom: "30px" }}>
          <h3>{flyout.phoneOptionsHeading}</h3>
          {flyout.phoneOptionsSubText && <p>{flyout.phoneOptionsSubText}</p>}
          {flyout.phoneNumber && (
            <p>
              <strong>Phone:</strong> <a href={`tel:${flyout.phoneNumber}`}>{flyout.phoneNumber}</a>
            </p>
          )}
          {flyout.phoneOptionsOpenTimesAdvanced && flyout.phoneOptionsOpenTimesAdvanced.length > 0 && (
            <div>
              <h4>Open Times:</h4>
              <ul>
                {flyout.phoneOptionsOpenTimesAdvanced.map((time, index) => (
                  <li key={index}>
                    {time.dayRange}: {time.timeRange}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )} */}

      {/* Info Section Links */}
      {/* {flyout.infoSectionHeading && (
        <div style={{ marginBottom: "30px" }}>
          <h3>{flyout.infoSectionHeading}</h3>
          {flyout.infoSectionLinks && flyout.infoSectionLinks.length > 0 && (
            <ul>
              {flyout.infoSectionLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ 
                      color: link.inverse ? '#fff' : '#000',
                      textDecoration: 'underline'
                    }}
                  >
                    {link.text}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      )} */}
    </div>
  );
}

export default Footer;
