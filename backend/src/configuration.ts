export default {
  bull: {
    redis: {
      host: `${process.env.RADIS_HOST}`,
      // host: 'localhost', // dev mode, почему то не работало пока так не сделал
      port: 6379,
    },
  },
  jwt: {
    secretOrKey: `${process.env.JWT_SECRET_KEY}`,
    expiresIn: 259200,
  },
  sendpulse: {
    userID: 'b1912e48d27f90d190f6c754350d3703',
    secret: 'bf69adb7f39823265a5627073108c996',
  },
  cryptoForFiles: {
    secretKey: 'vOVH6sdmpNWjRTIqCc7rdxs01lzEzfr3',
  },
  greenSMS: {
    login: 'Ekpa',
    password: 'P9PsdR2',
    token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjoiRWtwYSIsImlhdCI6MTY2ODQyNTI5OSwiaXNzIjoiYXBpLmdyZWVuc21zLnJ1In0.ZTwTxMELOE55kknJJOJaJHLBtCI1hN-EDyXDzz5G2TQ'
  }
};
