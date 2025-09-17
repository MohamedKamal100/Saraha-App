import { Router } from "express";
import * as UC from "./user.service.js";
import { authentication } from "../../middleware/authantction.js";
import { vaildation } from "../../middleware/vaildation.js";
import {
  freezeProfileValidationSchema,
  signinuserValidationSchema,
  unfreezeProfileValidationSchema,
  updatePasswordSchema,
  updateProfileValidationSchema,
  userValidationSchema,
  verifyOtpValidationSchema,
  verifyOtpValidationSchemaa,
} from "./user.vaildation.js";
import { authorization } from "../../middleware/authorization.js";
import { UserRoles } from "../../DB/models/user.model.js";
const userRouter = Router();
userRouter.post("/signup", vaildation(userValidationSchema), UC.signup);
userRouter.post("/signin", vaildation(signinuserValidationSchema), UC.signin);
userRouter.post("/confirm-code", UC.confirmCode);
userRouter.post("/refreshtoken", UC.refreshtoken);
userRouter.post("/logout", authentication, UC.logout);
userRouter.post("/forgetPassword",vaildation(verifyOtpValidationSchema), UC.forgetPassword);
userRouter.post("/auth/verify-otp",vaildation(verifyOtpValidationSchemaa),UC.verifyOtp);
userRouter.post("/send-code", UC.sendVerificationCode);
userRouter.get("/profile", authentication,authorization([Object.values(UserRoles)]), UC.profile);
userRouter.get("/getprofiledate/:id",UC.getprofiledate);
userRouter.get("/confirmemail/:token", UC.confermedEmail);
userRouter.patch("/changePassword", vaildation(updatePasswordSchema),authentication, UC.changePassword);
userRouter.put("/updateProfile",vaildation(updateProfileValidationSchema),authentication ,UC.updateProfile )
userRouter.delete("/unfreeze/{:id}",vaildation(unfreezeProfileValidationSchema),authentication ,UC.unfreezeProfile )
userRouter.delete("/freeze/{:id}",vaildation(freezeProfileValidationSchema),authentication ,UC.freezeProfile )

export default userRouter;

