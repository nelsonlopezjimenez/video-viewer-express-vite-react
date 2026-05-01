// import os from 'node:os'
// const user = os.userInfo();
// console.log(user.username);

let ct=0;
// (function loop() {
//   setTimeout(() => {
//       console.log(ct);
//       ct++;
//       if (ct<6) {
//         loop();
//       }
//   }, 3000);
// })();
function loop() {
  setTimeout(() => {
      console.log(ct);
      ct++;
      if (ct<6) {
        loop();
      }
  }, 1000);
}
loop()