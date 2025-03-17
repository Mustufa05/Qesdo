// import {firebase} from '@react-native-firebase/firestore';
// import notificaitonController from '../../Controllers/notificaiton.controller';

// const CryptoJS = require('crypto-js');

// export const generateCommonID = (usernames: string[]) => {
//   // Sort the usernames to ensure a consistent order
//   const ids = usernames.filter(i => !i.includes('admin'));
//   ids?.push('admin');
//   const sortedUsernames = ids?.sort();

//   // Create a single string from the sorted usernames
//   const dataString = sortedUsernames.join(',');

//   // Generate a hash using SHA-256 from crypto-js
//   const id = CryptoJS.SHA256(dataString).toString(CryptoJS.enc.Hex);

//   return id;
// };

// export type SendAdminMsgType = {
//   senderId: string;
//   receiverId: string[];
//   adminUserName: string;
//   createdAt: number;
//   msgId: string;
//   message: string;
//   isAdminRead: true;
//   readUsers: string[];
//   groupId: string;
// };
// export const SendAdminMsg = async (
//   commonData: SendAdminMsgType,
//   groupMembers: string[],
// ) => {
//   const ids = commonData.receiverId;
//   notificaitonController.sendNotification({
//     user_id: ids,
//     title: 'Admin',
//     body: commonData.message,
//   });
//   try {
//     await firebase
//       .firestore()
//       .collection('AdminRooms')
//       .doc(commonData.groupId)
//       .collection('GroupDetail')
//       .get()
//       .then(res => {
//         if (res.empty) {
//           firebase
//             .firestore()
//             .collection('AdminRooms')
//             .doc(commonData.groupId)
//             .collection('GroupDetail')
//             .doc('groupDetail')
//             .set({
//               groupId: commonData.groupId,
//               groupAdmin: commonData.adminUserName,
//               groupMembers: groupMembers,
//               createdAt: new Date().getTime(),
//               updatedAt: new Date().getTime(),
//             });
//         } else {
//           firebase
//             .firestore()
//             .collection('AdminRooms')
//             .doc(commonData.groupId)
//             .collection('GroupDetail')
//             .doc('groupDetail')
//             .update({
//               groupAdmin: commonData.adminUserName,
//               updatedAt: new Date().getTime(),
//             });
//         }
//       });
//     await firebase
//       .firestore()
//       .collection('admin')
//       .doc('admin')
//       .get()
//       .then(res => {
//         if (res.exists) {
//           const data = res.data()?.groupIds as string[];
//           const ids = data?.filter(i => i != commonData.groupId) || [];
//           ids.unshift(commonData.groupId as string);
//           firebase.firestore().collection('admin').doc('admin').update({
//             groupIds: ids,
//           });
//         } else {
//           firebase
//             .firestore()
//             .collection('admin')
//             .doc('admin')
//             .set({
//               groupIds: [commonData.groupId],
//             });
//         }
//       });
//     await firebase
//       .firestore()
//       .collection('AdminRooms')
//       .doc(commonData.groupId)
//       .collection('Chat')
//       .doc(commonData?.msgId)
//       .set(commonData);
//     ids.forEach(id => {
//       const oppId = commonData.groupId;
//       firebase
//         .firestore()
//         .collection('users')
//         .doc(id)
//         .get()
//         .then(res => {
//           const data = res.data()?.adminMessages as string[];
//           const ids = data?.filter(i => i != oppId) || [];
//           ids.unshift(oppId as string);
//           firebase.firestore().collection('users').doc(id).update({
//             adminMessages: ids,
//           });
//         });
//     });
//   } catch (error) {}
// };
