import java.awt.*;
import java.awt.geom.RoundRectangle2D;
import java.awt.image.BufferedImage;
import java.io.File;
import javax.imageio.ImageIO;

public class IconGen {
    public static void main(String[] args) throws Exception {
        // args: outDir badgeMain badgeSub bannerTitle c1Hex c2Hex
        File outDir = new File(args[0]);
        outDir.mkdirs();
        String badgeMain = args[1];
        String badgeSub = args[2];
        String bannerTitle = args[3];
        Color c1 = Color.decode(args[4]);
        Color c2 = Color.decode(args[5]);

        // 1. 256x256 Square Icon (ic_launcher.png)
        BufferedImage icon = new BufferedImage(256, 256, BufferedImage.TYPE_INT_ARGB);
        Graphics2D g = icon.createGraphics();
        setup(g);

        GradientPaint gp = new GradientPaint(0, 0, c1, 256, 256, c2);
        g.setPaint(gp);
        g.fill(new RoundRectangle2D.Float(10, 10, 236, 236, 52, 52));

        g.setColor(new Color(255, 255, 255, 65));
        g.setStroke(new BasicStroke(3f));
        g.draw(new RoundRectangle2D.Float(11, 11, 234, 234, 50, 50));
        g.setColor(new Color(255, 255, 255, 42));
        g.fill(new RoundRectangle2D.Float(34, 20, 188, 10, 5, 5));

        g.setColor(Color.WHITE);
        g.setFont(new Font("SansSerif", Font.BOLD, 56));
        drawCentered(g, "VTV", 128, 92);

        g.setColor(new Color(255, 255, 255, 244));
        int badgeW = badgeSub.isEmpty() ? 168 : 204;
        int badgeH = 70;
        int badgeX = (256 - badgeW) / 2;
        int badgeY = 118;
        g.fill(new RoundRectangle2D.Float(badgeX, badgeY, badgeW, badgeH, 20, 20));

        g.setColor(c2);
        if (badgeSub.isEmpty()) {
            g.setFont(new Font("SansSerif", Font.BOLD, 44));
            drawCentered(g, badgeMain, 128, badgeY + 50);
        } else {
            g.setFont(new Font("SansSerif", Font.BOLD, 30));
            drawCentered(g, badgeMain, 128, badgeY + 33);
            g.setFont(new Font("SansSerif", Font.BOLD, 17));
            drawCentered(g, badgeSub, 128, badgeY + 58);
        }

        g.setColor(new Color(255, 255, 255, 210));
        g.setFont(new Font("SansSerif", Font.BOLD, 15));
        drawCentered(g, "GETOUT LIVE", 128, 222);
        g.dispose();
        ImageIO.write(icon, "PNG", new File(outDir, "ic_launcher.png"));

        // 2. 320x180 Android TV Banner (banner.png)
        BufferedImage banner = new BufferedImage(320, 180, BufferedImage.TYPE_INT_ARGB);
        Graphics2D b = banner.createGraphics();
        setup(b);
        GradientPaint bgp = new GradientPaint(0, 0, c1, 320, 180, c2);
        b.setPaint(bgp);
        b.fillRect(0, 0, 320, 180);

        b.setColor(new Color(255, 255, 255, 28));
        b.fillOval(205, -45, 165, 165);
        b.setColor(new Color(255, 255, 255, 18));
        b.fillOval(-40, 110, 120, 120);

        b.setColor(Color.WHITE);
        if (badgeSub.isEmpty()) {
            b.setFont(new Font("SansSerif", Font.BOLD, 62));
            drawCentered(b, bannerTitle, 160, 102);
        } else {
            b.setFont(new Font("SansSerif", Font.BOLD, 50));
            drawCentered(b, "VTV5", 160, 74);
            b.setFont(new Font("SansSerif", Font.BOLD, 28));
            drawCentered(b, badgeSub, 160, 114);
        }

        b.setColor(new Color(255, 255, 255, 220));
        b.setFont(new Font("SansSerif", Font.BOLD, 15));
        drawCentered(b, "GETOUT · TRỰC TIẾP", 160, 152);
        b.dispose();
        ImageIO.write(banner, "PNG", new File(outDir, "banner.png"));
    }

    private static void setup(Graphics2D g) {
        g.setRenderingHint(RenderingHints.KEY_ANTIALIASING, RenderingHints.VALUE_ANTIALIAS_ON);
        g.setRenderingHint(RenderingHints.KEY_TEXT_ANTIALIASING, RenderingHints.VALUE_TEXT_ANTIALIAS_ON);
        g.setRenderingHint(RenderingHints.KEY_RENDERING, RenderingHints.VALUE_RENDER_QUALITY);
    }

    private static void drawCentered(Graphics2D g, String text, int cx, int baselineY) {
        FontMetrics fm = g.getFontMetrics();
        int x = cx - fm.stringWidth(text) / 2;
        g.drawString(text, x, baselineY);
    }
}
