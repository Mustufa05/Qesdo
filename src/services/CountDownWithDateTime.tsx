import React, {memo, useEffect, useState} from 'react';
import {Text} from 'react-native';
import moment from 'moment';
import {semiBold} from '../constants/Utils';

interface Props {
  sessionDate: string;
  sessionTime: string;
  setShowCountdown: (showCountdown: boolean) => void;
  setJoinSession?: (joinSession: boolean) => void;
}

const SessionCountdownWithDateAndTime = ({
  sessionDate,
  sessionTime,
  setShowCountdown,
  setJoinSession,
}: Props) => {
  const [countdown, setCountdown] = useState('');

  useEffect(() => {
    // Combine date and time into a single moment object
    const sessionDateTime = moment(
      `${sessionDate} ${sessionTime}`,
      'YYYY-MM-DD hh:mm A',
    );

    const interval = setInterval(() => {
      const now = moment();
      const duration = moment.duration(sessionDateTime.diff(now));
      if (duration.asSeconds() > 0 && duration.asSeconds() < 600) {
        const minutes = Math.floor(duration.asMinutes());
        const seconds = Math.floor(duration.seconds());
        setCountdown(`Session Starts in ${minutes} minutes ${seconds} seconds`);
        setShowCountdown(true);
      } else if (duration.asSeconds() < 0) {
        setJoinSession && setJoinSession(true);
        setCountdown('Session has started');
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [sessionDate, sessionTime]);

  return <Text style={semiBold(13, 'white')}>{countdown}</Text>;
};

export default memo(SessionCountdownWithDateAndTime);

// Usage example
// const YourComponent = () => {
//     const sessionDate = "2024-09-02"; // Example date
//     const sessionTime = "08:32 AM";   // Example time
//     return <SessionCountdown sessionDate={sessionDate} sessionTime={sessionTime} />;
// };
