import db from "..";
import { eq} from "drizzle-orm"
import { albums } from "../schema";
import { StoredFile } from "@/lib/upload/manifest";
import { Executor, first } from "../utils/helpers";

export const getAlbumByUserId = async (userId: string, exec: Executor = db) => {
    return first(await exec
        .select()
        .from(albums)
        .where(eq(albums.userId, userId))
        .limit(1));
}

export const upsertAlbumImages = async (userId: string, files: StoredFile[], exec: Executor = db) => {
    return first(await exec
        .insert(albums)
        .values({userId, files})
        .onConflictDoUpdate({
            target: albums.userId,
            set: {files}
        })
        .returning());
};