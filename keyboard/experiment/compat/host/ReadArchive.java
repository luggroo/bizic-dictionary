package biz.tujia.ime;

import java.io.*;
import java.util.*;
import java.util.zip.ZipFile;
import static biz.tujia.ime.ContentDeltaTest.require;

/** Can the installed APK reader still open every resource in a future ZIP? */
class ReadArchive {
    public static void main(String[] args) throws Exception {
        BundledContent data = new BundledContent(name -> {
            if (name.equals(BundledContent.ZIP)) return new FileInputStream(args[0]);
            if (name.equals("content-v1.idx")) return new FileInputStream(args[1]);
            throw new FileNotFoundException(name);
        });
        try (ZipFile archive = new ZipFile(args[0])) {
            for (var item : Collections.list(archive.entries())) {
                require(ContentChannel.allowed(item.getName()), item.getName());
                try (var actual = data.open(item.getName()); var want = archive.getInputStream(item)) {
                    require(Arrays.equals(actual.readAllBytes(), want.readAllBytes()), item.getName());
                }
            }
        }
    }
}
