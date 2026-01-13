# DNS Setup Troubleshooting Guide

## Current Status
✅ **DNS Records Added to SquareSpace**
- Type: A
- Name: @
- Value: 216.198.79.1
- TTL: 1 hr

## Why Your Site Isn't Live Yet

### DNS Propagation Time
DNS changes can take **15 minutes to 48 hours** to propagate worldwide, but typically:
- **Most users:** 15-30 minutes
- **Some regions:** 1-4 hours
- **Rare cases:** Up to 48 hours

With a **1 hour TTL**, your changes should propagate relatively quickly.

## How to Check DNS Propagation

### Method 1: Check DNS Propagation Status
Use these free tools to see if your DNS has propagated:

1. **DNS Checker** - https://dnschecker.org/
   - Enter your domain: `beezeecares.com`
   - Select record type: `A`
   - Check if `216.198.79.1` appears globally

2. **What's My DNS** - https://www.whatsmydns.net/
   - Enter: `beezeecares.com`
   - Check A record propagation

### Method 2: Command Line Check (Windows PowerShell)
```powershell
# Check DNS A record
nslookup beezeeecares.com

# Or use:
Resolve-DnsName beezeeecares.com -Type A
```

### Method 3: Online DNS Lookup
- **MXToolbox** - https://mxtoolbox.com/DNSLookup.aspx
- **DNSPerf** - https://www.dnsperf.com/

## Verify Your SquareSpace DNS Settings

Double-check in SquareSpace that:
1. ✅ The A record is **saved** (not just in draft)
2. ✅ The record shows as **active/enabled**
3. ✅ The IP address is exactly: `216.198.79.1` (no spaces, correct format)
4. ✅ The host/name field is `@` (or blank if SquareSpace uses blank for root domain)

## What to Do While Waiting

### 1. Verify on Vercel
- Go to your Vercel dashboard
- Navigate to your project → Settings → Domains
- Click **"Refresh"** next to `beezeecares.com`
- Check if status changes from "Invalid Configuration" to "Valid"

### 2. Clear Your Local DNS Cache
**Windows:**
```powershell
# Run as Administrator
ipconfig /flushdns
```

**Mac:**
```bash
sudo dscacheutil -flushcache
sudo killall -HUP mDNSResponder
```

**Linux:**
```bash
sudo systemd-resolve --flush-caches
```

### 3. Try Different Networks
- Try accessing from mobile data (different DNS servers)
- Try from a different location/network
- Use a VPN to test from different regions

## Common Issues & Solutions

### Issue: DNS Still Not Propagating After 2 Hours

**Possible Causes:**
1. **TTL Too High** - Your TTL is 1 hour, which is good. If it was higher, it would take longer.
2. **Cached DNS** - Your ISP or local DNS cache might be holding old records
3. **Incorrect Record** - Double-check the IP address matches exactly

**Solutions:**
- Wait a bit longer (up to 4 hours is normal)
- Clear DNS cache (see above)
- Verify the record is correct in SquareSpace

### Issue: Vercel Still Shows "Invalid Configuration"

**Check:**
1. Is the A record exactly `216.198.79.1`? (no typos)
2. Is the record type `A` (not `CNAME` or `AAAA`)?
3. Is the host/name field `@` or blank (for root domain)?
4. Click "Refresh" on Vercel dashboard

### Issue: Site Works But Shows "Not Secure" or SSL Error

**Solution:**
- Vercel automatically provisions SSL certificates
- This can take an additional 5-10 minutes after DNS propagates
- Wait a bit longer, or manually trigger SSL in Vercel settings

## Expected Timeline

| Time | Status |
|------|--------|
| 0-15 min | DNS propagating, site not accessible |
| 15-30 min | Most users can access, some regions still propagating |
| 30-60 min | Global propagation complete |
| 1-4 hours | Full propagation (rare cases) |

## Quick Verification Checklist

- [ ] DNS record added in SquareSpace
- [ ] Record is active/enabled (not draft)
- [ ] IP address is correct: `216.198.79.1`
- [ ] Record type is `A` (not CNAME)
- [ ] Host/name is `@` or blank
- [ ] Clicked "Refresh" on Vercel dashboard
- [ ] Waited at least 15-30 minutes
- [ ] Cleared local DNS cache
- [ ] Checked DNS propagation tools

## Still Not Working?

If after 4 hours the site still isn't live:

1. **Verify SquareSpace Settings:**
   - Log into SquareSpace
   - Go to DNS settings
   - Confirm the A record is visible and active
   - Take a screenshot for reference

2. **Check Vercel:**
   - Go to project settings → Domains
   - Check for any error messages
   - Verify domain is added correctly

3. **Contact Support:**
   - **Vercel Support:** support@vercel.com or their dashboard chat
   - **SquareSpace Support:** If DNS settings seem incorrect

## Testing Your Site

Once DNS propagates, test:
- ✅ `http://beezeecares.com` (should redirect to HTTPS)
- ✅ `https://beezeecares.com` (should show your site)
- ✅ `www.beezeecares.com` (if you've set up www subdomain)

## Additional Notes

- **SquareSpace DNS:** Make sure you're editing DNS in the correct place (not just domain settings)
- **Multiple Records:** You should only need the one A record for the root domain
- **Subdomains:** If you want `www.beezeecares.com`, you'll need a separate CNAME record pointing to `cname.vercel-dns.com` (check Vercel dashboard for exact value)

## Success Indicators

You'll know it's working when:
- ✅ Vercel dashboard shows "Valid" instead of "Invalid Configuration"
- ✅ DNS checker tools show `216.198.79.1` for your domain
- ✅ Visiting `beezeecares.com` shows your BeeZee Cares website
- ✅ SSL certificate is active (green padlock in browser)

---

**Current Recommendation:** Wait 15-30 minutes, then check DNS propagation tools. If it's been over an hour and still not working, double-check your SquareSpace DNS settings.
