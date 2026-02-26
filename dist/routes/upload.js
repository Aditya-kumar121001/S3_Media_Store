"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const router = (0, express_1.Router)();
const client_s3_1 = require("@aws-sdk/client-s3");
const s3 = new client_s3_1.S3Client({
    endpoint: 'https://s3.us-west-004.backblazeb2.com',
    region: 'us-west-004'
});
// Create a bucket and upload something into it
var bucketName = 'company-icons';
var keyName = process.env.AWS;
router.post("/initiate-upload", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield s3.send(new client_s3_1.CreateBucketCommand({ Bucket: bucketName }));
        yield s3.send(new client_s3_1.PutObjectCommand({
            Bucket: bucketName,
            Key: keyName,
            Body: 'Hello World!'
        }));
        console.log("Successfully uploaded data to " + bucketName + "/" + keyName);
    }
    catch (err) {
        console.log("Error: ", err);
    }
}));
exports.default = router;
//# sourceMappingURL=upload.js.map