// import {firebase} from '@react-native-firebase/firestore';
// import {store} from '../../Store/Store';
// import {userDetailType} from '../../Store/Data/Auth/AuthSlice';
// import {messageType} from '../../Models/Auth/UserChat.Model';
// import {TicketListType} from '../../Models/Auth/Ticket.Model';
// import notificaitonController from '../../Controllers/notificaiton.controller';

// export const userCollection = () => {
//   return firebase.firestore().collection('users');
// };
// export const myCollection = () =>
//   userCollection().doc(store.getState().userData.data._id as string);

// export const userByID = (id: string | any) => {
//   return firebase.firestore().collection('users').doc(id);
// };

// export const AddUserToCollection = (data: userDetailType) => {
//   const myCollection = userByID(data?._id);
//   const {
//     _id,
//     aboutMe,
//     approvalStatus,
//     bannerPhoto,
//     basicInfo,
//     dateOfBirth,
//     isProfileCompleted,
//     status,
//     tagLine,
//     rating,
//     visible,
//   } = data;
//   const userData = {
//     _id,
//     aboutMe: aboutMe || '',
//     approvalStatus: approvalStatus || '',
//     bannerPhoto: bannerPhoto || '',
//     basicInfo: basicInfo || '',
//     dateOfBirth: dateOfBirth || '',
//     isProfileCompleted: isProfileCompleted || '',
//     status: status || '',
//     tagLine: tagLine || '',
//     rating: rating || 0,
//     visible: visible || '',
//   };
//   console.log('🚀 ~ AddUserToCollection ~ userData:', userData);
//   myCollection
//     .get()
//     .then(doc => {
//       if (!doc.exists) {
//         myCollection.set(userData);
//       } else {
//         myCollection.update(userData);
//       }
//     })
//     .catch(err => {
//       console.log(err, 'firebase errors');
//     });
// };

// export const getUserById = (
//   id: string,
//   callBack: (data: userDetailType) => void,
// ) => {
//   userCollection()
//     .doc(id)
//     .onSnapshot(res => {
//       console.log('🚀 ~ getUserById ~ res:', res);
//       callBack(res.data() as userDetailType);
//     });
// };
// export const UpdateAdminTypingStatus = (
//   isTyping?: boolean,
//   issueId?: string,
// ) => {
//   if (isTyping) {
//     return firebase
//       .firestore()
//       .collection('Tickets')
//       .doc(issueId)
//       .collection('Ticket Details')
//       .doc('details')
//       .set({adminTyping: true});
//   } else {
//     return firebase
//       .firestore()
//       .collection('Tickets')
//       .doc(issueId)
//       .collection('Ticket Details')
//       .doc('details')
//       .set({adminTyping: false});
//   }
// };
// export const UpdateTypingStatus = (isTyping?: boolean, userId?: string) => {
//   if (isTyping) {
//     myCollection().update({isTyping: {userId, isTyping}});
//   } else {
//     myCollection().update({isTyping: false});
//   }
// };
// export const UpdateUserStatus = (status: string) => {
//   if (!store.getState().userData?.data?._id) return;
//   myCollection().update({status});
// };
// export const generateRoomId = (id: string, _id?: string) => {
//   const myId = _id ? _id : store.getState().userData?.data?._id;
//   if (!myId) return '';
//   if (myId > id) {
//     return `${myId}-${id}`;
//   } else {
//     return `${id}-${myId}`;
//   }
// };

// export const getIdsFromRoomId = (roomId: string) => {
//   const myId = store.getState().userData?.data?._id;
//   if (!myId) return {oppId: '', myId: ''};
//   const ids = roomId?.split('-');
//   const oppId = ids?.filter(id => id != myId);
//   return {oppId: oppId[0], myId};
// };

// export const chatCollectionByRoomID = (roomId: string) => {
//   return firebase
//     .firestore()
//     .collection('Rooms')
//     .doc(roomId)
//     .collection('Chat');
// };

// export const onSend = (mess: messageType, roomId: string) => {
//   const ids = roomId.split('-');
//   chatCollectionByRoomID(roomId).doc(mess?.msgId).set(mess);
//   ids.forEach(id => {
//     const oppId = ids.find(i => i != id);
//     userByID(id)
//       .get()
//       .then(res => {
//         const data = res.data()?.chatsIds as string[];
//         const ids = data?.filter(i => i != oppId) || [];
//         ids.unshift(oppId as string);
//         userCollection().doc(id).update({
//           chatsIds: ids,
//         });
//       });
//   });
// };

// export const TicketCollectionByIssueID = (issueId: string) => {
//   return firebase
//     .firestore()
//     .collection('Tickets')
//     .doc(issueId)
//     .collection('Chat');
// };

// export const onTicketSend = async (
//   mess: messageType,
//   issueId: string,
//   ticketType: string,
// ) => {
//   TicketCollectionByIssueID(issueId).doc(mess?.msgId).set(mess);
//   notificaitonController.sendNotification({
//     user_id: [mess?.receiverId],
//     title: `Ticket ${issueId}`,
//     body: mess?.file ? 'Admin Sent you a file' : mess?.message,
//   });
//   if (mess?.receiverId) {
//     const userRef = firebase
//       .firestore()
//       .collection('users')
//       .doc(mess?.receiverId); // Adjust collection name if needed
//     try {
//       await userRef.update({
//         [ticketType + 'Count']: firebase.firestore.FieldValue.increment(1),
//       });
//     } catch (error) {}
//   }
// };

// export const onCreateTicket = ({
//   ticketNo,
//   whatDoYouNeedHelpWith,
//   screenRecording,
//   screenShot,
// }: TicketListType & {screenShot?: any}) => {
//   const myId = store.getState().userData?.data?._id;
//   userByID(myId)
//     .get()
//     .then(res => {
//       const ids = res.data()?.tickets || [];
//       ids.unshift(ticketNo as string);
//       userCollection().doc(myId).update({
//         tickets: ids,
//       });
//     })
//     .catch(err => {
//       console.log(err, 'errerrerrerr');
//     });
//   const data = {
//     message: `Ticket ${ticketNo}\nMessage: ${whatDoYouNeedHelpWith}`,
//     createdAt: new Date().getTime(),
//     msgId: new Date().getTime().toString(),
//     isRead: false,
//     receiverId: 'admin',
//     senderId: myId,
//     type: 'message',
//   };
//   whatDoYouNeedHelpWith &&
//     TicketCollectionByIssueID(ticketNo).doc(data?.msgId).set(data);
//   const data2 = {
//     message: '',
//     createdAt: new Date().getTime(),
//     msgId: new Date().getTime().toString(),
//     isRead: false,
//     file: screenRecording,
//     fileType: 'video',
//     receiverId: 'admin',
//     senderId: myId,
//     type: 'message',
//   };
//   screenRecording &&
//     TicketCollectionByIssueID(ticketNo).doc(data2?.msgId).set(data2);
//   const data3: messageType = {
//     message: '',
//     createdAt: new Date().getTime(),
//     msgId: new Date().getTime().toString(),
//     isRead: false,
//     file: screenShot,
//     fileType: 'image',
//     receiverId: 'admin',
//     senderId: myId,
//     type: 'message',
//   };
//   screenShot &&
//     TicketCollectionByIssueID(ticketNo).doc(data2?.msgId).set(data3);
// };
