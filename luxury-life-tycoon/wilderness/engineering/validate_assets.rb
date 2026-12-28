require 'json'
assets = JSON.parse(STDIN.read)
abort 'Expected asset array' unless assets.is_a?(Array)
assets.each do |a|
  abort 'Invalid asset budget' unless a['triangles'].is_a?(Integer) && a['triangles'].between?(0,30000) && a['bytes'].is_a?(Integer) && a['bytes'].between?(0,8000000)
end
puts 'Asset budgets passed'
