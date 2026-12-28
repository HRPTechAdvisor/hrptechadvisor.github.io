public final class AssetBudget {
 public static boolean valid(long triangles,long bytes) {
 return triangles>=0 && triangles<=30000 && bytes>=0 && bytes<=8000000;
 }
 public static void main(String[] args) {
 if(!valid(13000,2000000)||valid(-1,0)||valid(30001,0))throw new AssertionError();
 }
}
