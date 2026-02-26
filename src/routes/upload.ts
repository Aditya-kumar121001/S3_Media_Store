import { Router } from "express"
const router = Router();
import { S3Client, CreateBucketCommand, PutObjectCommand } from '@aws-sdk/client-s3';
import { v4 as uuid } from 'uuid';

const s3 = new S3Client({
    endpoint: 'https://s3.us-west-004.backblazeb2.com',
    region: 'us-west-004'
});
  
  // Create a bucket and upload something into it
var bucketName = 'company-icons';
var keyName = process.env.AWS;
  

router.post("/initiate-upload", async (req, res) => {
    try {
        await s3.send(new CreateBucketCommand({ Bucket: bucketName }));
      
        await s3.send(new PutObjectCommand({
          Bucket: bucketName,
          Key: keyName,
          Body: 'Hello World!'
        }));
      
        console.log("Successfully uploaded data to " + bucketName + "/" + keyName);
      } catch (err) {
        console.log("Error: ", err);
      }
})

export default router;